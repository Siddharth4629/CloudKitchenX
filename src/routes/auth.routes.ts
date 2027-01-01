import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { z } from 'zod';
import { createTenantContext } from '../db/tenantScope';
import { AppError } from '../errors/AppError';
import { authenticateMiddleware } from '../middleware/auth';
import { ROLE_PERMISSIONS } from '../middleware/rbac';
import { validateBody } from '../middleware/validate';
import { OutletDocument, OutletModel, USER_ROLES, UserDocument } from '../models';
import { SUPPORTED_LOCALES } from '../i18n/types';
import { asyncHandler } from '../utils/asyncHandler';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';

export const authRouter = Router();

const loginSchema = z.object({
  outletCode: z.string().trim().min(2).max(32),
  email: z.string().trim().email().max(160),
  password: z.string().min(6).max(128),
});

const registerSchema = z.object({
  outletCode: z.string().trim().min(2).max(32),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  password: z.string().min(8).max(128),
  role: z.enum(USER_ROLES).default('CASHIER'),
  preferredLocale: z.enum(SUPPORTED_LOCALES).default('en'),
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

authRouter.post(
  '/login',
  validateBody(loginSchema),
  asyncHandler(async (req, res) => {
    const { outletCode, email, password } = req.body as z.infer<typeof loginSchema>;

    const outlet = await OutletModel.findOne({ code: outletCode.toUpperCase() }).exec();
    if (!outlet) {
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
    const user = await tenant.users.findOne({ email: email.toLowerCase() });

    if (!user) {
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

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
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

authRouter.post(
  '/register',
  validateBody(registerSchema),
  asyncHandler(async (req, res) => {
    const input = req.body as z.infer<typeof registerSchema>;

    const outlet = await OutletModel.findOne({ code: input.outletCode.toUpperCase() }).exec();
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

    const tenant = createTenantContext(outlet._id);
    const passwordHash = await bcrypt.hash(input.password, 10);

    const user = await tenant.users.create({
      name: input.name,
      email: input.email.toLowerCase(),
      passwordHash,
      role: input.role,
      preferredLocale: input.preferredLocale,
      isActive: true,
    });

    const claims = {
      userId: user._id.toString(),
      outletId: outlet._id.toString(),
      role: user.role,
    };

    res.status(201).json({
      success: true,
      message: req.t('auth.registerSuccess'),
      data: {
        accessToken: signAccessToken(claims),
        refreshToken: signRefreshToken(claims),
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
    const outlets = await OutletModel.find({ isActive: true })
      .sort({ code: 1 })
      .exec();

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
  '/register-branch',
  validateBody(registerBranchSchema),
  asyncHandler(async (req, res) => {
    const input = req.body as z.infer<typeof registerBranchSchema>;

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
  validateBody(refreshSchema),
  asyncHandler(async (req, res) => {
    const { refreshToken } = req.body as z.infer<typeof refreshSchema>;
    const claims = verifyRefreshToken(refreshToken);

    const tenant = createTenantContext(claims.outletId);
    const [outlet, user] = await Promise.all([
      tenant.getOutlet(),
      tenant.users.findById(claims.sub),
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
      tenant.users.findById(auth.userId),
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
