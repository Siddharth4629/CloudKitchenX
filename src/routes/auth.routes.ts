import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { z } from 'zod';
import { isDemoModeEnabled, isPublicBranchRegistrationEnabled } from '../config/env';
import { createTenantContext } from '../db/tenantScope';
import { AppError } from '../errors/AppError';
import { SUPPORTED_LOCALES } from '../i18n/types';
import { authenticateMiddleware } from '../middleware/auth';
import {
  customerSignUpRateLimiter,
  loginEmailRateLimiter,
  loginIpRateLimiter,
  refreshRateLimiter,
  registerBranchRateLimiter,
  switchOutletRateLimiter,
} from '../middleware/rateLimit';
import { ROLE_PERMISSIONS, requireRoles } from '../middleware/rbac';
import { validateBody } from '../middleware/validate';
import { OutletDocument, OutletModel, STAFF_ROLES, UserDocument, UserModel } from '../models';
import { asyncHandler } from '../utils/asyncHandler';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';

export const authRouter = Router();

// Precomputed bcrypt hash used when no account matches to normalize login timing
const DUMMY_PASSWORD_HASH = '$2b$10$CwTycUXWue0Thq9StjUM0uJ8u1S2Y9f/v5r.m9nG9B9zY2fW8p7eG';

const loginSchema = z.object({
  outletCode: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined))
    .refine((v) => v === undefined || (v.length >= 2 && v.length <= 32)),
  email: z.string().trim().email().max(160),
  password: z.string().min(6).max(128),
});

const registerBranchSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .min(3)
    .max(32)
    .regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/),
  name: z.string().trim().min(2).max(120),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
  address: z.string().trim().min(5).max(255),
  phone: z.string().trim().min(7).max(24),
  defaultLocale: z.enum(SUPPORTED_LOCALES).default('en'),
  adminName: z.string().trim().min(2).max(120),
  adminEmail: z.string().trim().email().max(160),
  adminPassword: z.string().min(8).max(128),
});

const refreshSchema = z.object({
  refreshToken: z.string().trim().min(1),
});

const customerSignUpSchema = z
  .object({
    outletCode: z.string().trim().min(2).max(32).optional(),
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(160),
    password: z.string().min(8).max(128),
    preferredLocale: z.enum(SUPPORTED_LOCALES).default('en'),
  })
  .strict();

const switchOutletSchema = z.object({
  outletCode: z.string().trim().min(2).max(32),
});

function formatUser(user: UserDocument) {
  return {
    id: user._id.toString(),
    outletId: user.outletId.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    preferredLocale: user.preferredLocale,
    isActive: user.isActive,
    permissions: ROLE_PERMISSIONS[user.role],
  };
}

function formatOutlet(outlet: OutletDocument) {
  return {
    id: outlet._id.toString(),
    code: outlet.code,
    name: outlet.name,
    city: outlet.city,
    state: outlet.state,
    defaultLocale: outlet.defaultLocale,
    timezone: outlet.timezone,
    isActive: outlet.isActive,
  };
}

authRouter.get('/config', (req, res) => {
  res.status(200).json({
    success: true,
    message: req.t('common.fetched'),
    data: {
      allowPublicBranchRegistration: isPublicBranchRegistrationEnabled(),
      demoMode: isDemoModeEnabled(),
    },
    meta: {
      locale: req.locale,
      requestId: req.requestId,
    },
  });
});

authRouter.post(
  '/login',
  loginIpRateLimiter,
  loginEmailRateLimiter,
  validateBody(loginSchema),
  asyncHandler(async (req, res) => {
    const { outletCode, email, password } = req.body as z.infer<typeof loginSchema>;
    const normalizedEmail = email.toLowerCase();

    let outlet: OutletDocument | null = null;
    let user: UserDocument | null = null;

    if (outletCode) {
      outlet = await OutletModel.findOne({ code: outletCode.toUpperCase() }).exec();
      if (!outlet) {
        await bcrypt.compare(password, DUMMY_PASSWORD_HASH);
        throw new AppError({
          statusCode: 401,
          code: 'INVALID_CREDENTIALS',
          messageKey: 'error.invalidCredentials',
        });
      }

      if (!outlet.isActive) {
        throw new AppError({
          statusCode: 403,
          code: 'OUTLET_INACTIVE',
          messageKey: 'error.outletInactive',
        });
      }

      const tenant = createTenantContext(outlet._id);
      user = await tenant.users.findOne({ email: normalizedEmail });
      if (!user) {
        await bcrypt.compare(password, DUMMY_PASSWORD_HASH);
        throw new AppError({
          statusCode: 401,
          code: 'INVALID_CREDENTIALS',
          messageKey: 'error.invalidCredentials',
        });
      }

      const passwordMatches = await bcrypt.compare(password, user.passwordHash);
      if (!passwordMatches) {
        throw new AppError({
          statusCode: 401,
          code: 'INVALID_CREDENTIALS',
          messageKey: 'error.invalidCredentials',
        });
      }

      if (!user.isActive) {
        throw new AppError({
          statusCode: 403,
          code: 'ACCOUNT_DISABLED',
          messageKey: 'error.accountDisabled',
        });
      }
    } else {
      const candidates = await UserModel.find({ email: normalizedEmail }).exec();
      if (candidates.length === 0) {
        await bcrypt.compare(password, DUMMY_PASSWORD_HASH);
        throw new AppError({
          statusCode: 401,
          code: 'INVALID_CREDENTIALS',
          messageKey: 'error.invalidCredentials',
        });
      }

      // Always verify passwords BEFORE revealing whether an email exists at multiple outlets
      const matchedUsers: UserDocument[] = [];
      for (const candidate of candidates) {
        if (await bcrypt.compare(password, candidate.passwordHash)) {
          matchedUsers.push(candidate);
        }
      }

      if (matchedUsers.length === 0) {
        throw new AppError({
          statusCode: 401,
          code: 'INVALID_CREDENTIALS',
          messageKey: 'error.invalidCredentials',
        });
      }

      const activeUsers = matchedUsers.filter((u) => u.isActive);
      if (activeUsers.length === 0) {
        throw new AppError({
          statusCode: 403,
          code: 'ACCOUNT_DISABLED',
          messageKey: 'error.accountDisabled',
        });
      }

      const outletIds = Array.from(new Set(activeUsers.map((u) => u.outletId.toString())));
      const outletDocs = await OutletModel.find({ _id: { $in: outletIds } }).exec();
      const outletMap = new Map<string, OutletDocument>(
        outletDocs.map((o) => [o._id.toString(), o])
      );
      const usableMatches: Array<{ user: UserDocument; outlet: OutletDocument }> = [];
      for (const activeUser of activeUsers) {
        const matchedOutlet = outletMap.get(activeUser.outletId.toString());
        if (matchedOutlet && matchedOutlet.isActive) {
          usableMatches.push({ user: activeUser, outlet: matchedOutlet });
        }
      }

      if (usableMatches.length === 0) {
        throw new AppError({
          statusCode: 403,
          code: 'OUTLET_INACTIVE',
          messageKey: 'error.outletInactive',
        });
      }

      if (usableMatches.length === 1) {
        user = usableMatches[0]!.user;
        outlet = usableMatches[0]!.outlet;
      } else {
        // If existing data has a customer account colliding with a unique staff account,
        // prefer the staff account so staff login is never disrupted.
        const staffMatches = usableMatches.filter((m) => m.user.role !== 'CUSTOMER');
        if (staffMatches.length === 1) {
          user = staffMatches[0]!.user;
          outlet = staffMatches[0]!.outlet;
        } else {
          throw new AppError({
            statusCode: 400,
            code: 'OUTLET_REQUIRED',
            messageKey: 'error.outletRequired',
          });
        }
      }
    }

    if (!user || !outlet) {
      throw new AppError({
        statusCode: 401,
        code: 'INVALID_CREDENTIALS',
        messageKey: 'error.invalidCredentials',
      });
    }

    const claims = {
      userId: user._id.toString(),
      outletId: outlet._id.toString(),
      role: user.role,
    };

    const accessToken = signAccessToken(claims);
    const refreshToken = signRefreshToken(claims);

    res.status(200).json({
      success: true,
      message: req.t('auth.loginSuccess'),
      data: {
        accessToken,
        refreshToken,
        user: formatUser(user),
        outlet: formatOutlet(outlet),
      },
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

authRouter.get(
  '/outlets',
  asyncHandler(async (req, res) => {
    const outlets = await OutletModel.find({ isActive: true }).sort({ code: 1 }).exec();

    res.status(200).json({
      success: true,
      message: req.t('common.fetched'),
      data: outlets.map(formatOutlet),
      meta: {
        total: outlets.length,
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

authRouter.post(
  '/customer-signup',
  customerSignUpRateLimiter,
  validateBody(customerSignUpSchema),
  asyncHandler(async (req, res) => {
    const input = req.body as z.infer<typeof customerSignUpSchema>;
    const normalizedEmail = input.email.toLowerCase();

    const outlet = input.outletCode
      ? await OutletModel.findOne({ code: input.outletCode.toUpperCase() }).exec()
      : await OutletModel.findOne({ isActive: true }).sort({ code: 1 }).exec();

    if (!outlet) {
      throw new AppError({
        statusCode: 404,
        code: 'NOT_FOUND',
        messageKey: 'error.notFound',
      });
    }

    if (!outlet.isActive) {
      throw new AppError({
        statusCode: 403,
        code: 'OUTLET_INACTIVE',
        messageKey: 'error.outletInactive',
      });
    }

    const existingStaff = await UserModel.exists({
      email: normalizedEmail,
      role: { $in: STAFF_ROLES },
    }).exec();
    if (existingStaff) {
      throw new AppError({
        statusCode: 409,
        code: 'EMAIL_RESERVED_FOR_STAFF',
        messageKey: 'error.emailReservedForStaff',
      });
    }

    const existingCustomer = await UserModel.exists({
      email: normalizedEmail,
      role: 'CUSTOMER',
    }).exec();
    if (existingCustomer) {
      throw new AppError({
        statusCode: 409,
        code: 'CONFLICT',
        messageKey: 'error.conflict',
      });
    }

    const tenant = createTenantContext(outlet._id);
    const passwordHash = await bcrypt.hash(input.password, 10);

    const customer = await tenant.users.create({
      name: input.name,
      email: normalizedEmail,
      passwordHash,
      role: 'CUSTOMER',
      preferredLocale: input.preferredLocale,
      isActive: true,
    });

    const claims = {
      userId: customer._id.toString(),
      outletId: outlet._id.toString(),
      role: customer.role,
    };

    res.status(201).json({
      success: true,
      message: req.t('auth.customerRegistered'),
      data: {
        accessToken: signAccessToken(claims),
        refreshToken: signRefreshToken(claims),
        user: formatUser(customer),
        outlet: formatOutlet(outlet),
      },
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

authRouter.post(
  '/switch-outlet',
  authenticateMiddleware,
  requireRoles('CUSTOMER'),
  switchOutletRateLimiter,
  validateBody(switchOutletSchema),
  asyncHandler(async (req, res) => {
    const { outletCode } = req.body as z.infer<typeof switchOutletSchema>;
    const outlet = await OutletModel.findOne({ code: outletCode.toUpperCase() }).exec();

    if (!outlet) {
      throw new AppError({
        statusCode: 404,
        code: 'NOT_FOUND',
        messageKey: 'error.notFound',
      });
    }

    if (!outlet.isActive) {
      throw new AppError({
        statusCode: 403,
        code: 'OUTLET_INACTIVE',
        messageKey: 'error.outletInactive',
      });
    }

    const customer = await UserModel.findOne({
      _id: req.auth!.userId,
      role: 'CUSTOMER',
    }).exec();

    if (!customer || !customer.isActive) {
      throw new AppError({
        statusCode: 401,
        code: 'UNAUTHORIZED',
        messageKey: 'error.unauthorized',
      });
    }

    const claims = {
      userId: customer._id.toString(),
      outletId: outlet._id.toString(),
      role: customer.role,
    };

    res.status(200).json({
      success: true,
      message: req.t('common.updated'),
      data: {
        accessToken: signAccessToken(claims),
        refreshToken: signRefreshToken(claims),
        user: formatUser(customer),
        outlet: formatOutlet(outlet),
      },
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

authRouter.post(
  '/register-branch',
  registerBranchRateLimiter,
  (req, _res, next) => {
    if (!isPublicBranchRegistrationEnabled()) {
      next(
        new AppError({
          statusCode: 403,
          code: 'BRANCH_REGISTRATION_DISABLED',
          messageKey: 'error.branchRegistrationDisabled',
        })
      );
      return;
    }
    next();
  },
  validateBody(registerBranchSchema),
  asyncHandler(async (req, res) => {
    const input = req.body as z.infer<typeof registerBranchSchema>;
    const normalizedAdminEmail = input.adminEmail.toLowerCase();

    const collidingCustomer = await UserModel.exists({
      email: normalizedAdminEmail,
      role: 'CUSTOMER',
    }).exec();
    if (collidingCustomer) {
      throw new AppError({
        statusCode: 409,
        code: 'CUSTOMER_EMAIL_CONFLICT',
        messageKey: 'error.customerEmailConflict',
      });
    }

    const outlet = await OutletModel.create({
      code: input.code,
      name: input.name,
      city: input.city,
      state: input.state,
      address: input.address,
      phone: input.phone,
      defaultLocale: input.defaultLocale,
      timezone: 'Asia/Kolkata',
      isActive: true,
    });

    const tenant = createTenantContext(outlet._id);
    const passwordHash = await bcrypt.hash(input.adminPassword, 10);

    let adminUser: UserDocument;
    try {
      adminUser = await tenant.users.create({
        name: input.adminName,
        email: input.adminEmail.toLowerCase(),
        passwordHash,
        role: 'OUTLET_ADMIN',
        preferredLocale: input.defaultLocale,
        isActive: true,
      });
    } catch (err) {
      await OutletModel.deleteOne({ _id: outlet._id }).exec();
      throw err;
    }

    const claims = {
      userId: adminUser._id.toString(),
      outletId: outlet._id.toString(),
      role: adminUser.role,
    };

    res.status(201).json({
      success: true,
      message: req.t('auth.branchRegistered'),
      data: {
        accessToken: signAccessToken(claims),
        refreshToken: signRefreshToken(claims),
        user: formatUser(adminUser),
        outlet: formatOutlet(outlet),
      },
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

authRouter.post(
  '/refresh',
  refreshRateLimiter,
  validateBody(refreshSchema),
  asyncHandler(async (req, res) => {
    const { refreshToken } = req.body as z.infer<typeof refreshSchema>;
    const claims = verifyRefreshToken(refreshToken);

    const tenant = createTenantContext(claims.outletId);
    const [outlet, user] = await Promise.all([
      tenant.getOutlet(),
      claims.role === 'CUSTOMER'
        ? UserModel.findOne({ _id: claims.sub, role: 'CUSTOMER' }).exec()
        : tenant.users.findById(claims.sub),
    ]);

    if (!outlet || !outlet.isActive) {
      throw new AppError({
        statusCode: 403,
        code: 'OUTLET_INACTIVE',
        messageKey: 'error.outletInactive',
      });
    }

    if (!user) {
      throw new AppError({
        statusCode: 401,
        code: 'TOKEN_INVALID',
        messageKey: 'error.tokenInvalid',
      });
    }

    if (!user.isActive) {
      throw new AppError({
        statusCode: 403,
        code: 'ACCOUNT_DISABLED',
        messageKey: 'error.accountDisabled',
      });
    }

    const nextClaims = {
      userId: user._id.toString(),
      outletId: outlet._id.toString(),
      role: user.role,
    };

    res.status(200).json({
      success: true,
      message: req.t('auth.refreshSuccess'),
      data: {
        accessToken: signAccessToken(nextClaims),
        refreshToken: signRefreshToken(nextClaims),
      },
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

authRouter.get(
  '/me',
  authenticateMiddleware,
  asyncHandler(async (req, res) => {
    const tenant = req.tenant!;
    const auth = req.auth!;

    const [outlet, user] = await Promise.all([
      tenant.getOutlet(),
      auth.role === 'CUSTOMER'
        ? UserModel.findOne({ _id: auth.userId, role: 'CUSTOMER' }).exec()
        : tenant.users.findById(auth.userId),
    ]);

    if (!outlet || !outlet.isActive) {
      throw new AppError({
        statusCode: 403,
        code: 'OUTLET_INACTIVE',
        messageKey: 'error.outletInactive',
      });
    }

    if (!user || !user.isActive) {
      throw new AppError({
        statusCode: 401,
        code: 'UNAUTHORIZED',
        messageKey: 'error.unauthorized',
      });
    }

    res.status(200).json({
      success: true,
      message: req.t('auth.profileFetched'),
      data: {
        user: formatUser(user),
        outlet: formatOutlet(outlet),
      },
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);
