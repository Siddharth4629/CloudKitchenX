const acceptLanguageParam = {
  $ref: '#/components/parameters/AcceptLanguageHeader',
};

const langQueryParam = {
  $ref: '#/components/parameters/LangQueryParam',
};

const commonLocaleParams = [acceptLanguageParam, langQueryParam];

const paginationQueryParams = [
  ...commonLocaleParams,
  {
    name: 'page',
    in: 'query',
    schema: { type: 'integer', minimum: 1, default: 1 },
    description: 'Page number (1-indexed)',
  },
  {
    name: 'limit',
    in: 'query',
    schema: { type: 'integer', minimum: 1, maximum: 100, default: 20 },
    description: 'Items per page (max 100)',
  },
  {
    name: 'sortOrder',
    in: 'query',
    schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' },
  },
];

const idPathParam = {
  name: 'id',
  in: 'path',
  required: true,
  schema: { type: 'string', pattern: '^[a-fA-F0-9]{24}$' },
  description: '24-character MongoDB ObjectId',
};

const standardAuthErrorResponses = {
  '400': { $ref: '#/components/responses/BadRequestError' },
  '401': { $ref: '#/components/responses/UnauthorizedError' },
  '403': { $ref: '#/components/responses/ForbiddenError' },
  '404': { $ref: '#/components/responses/NotFoundError' },
  '409': { $ref: '#/components/responses/ConflictError' },
  '500': { $ref: '#/components/responses/InternalError' },
};

const bearerSecurity = [{ BearerAuth: [] }];

export const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'CloudKitchenX Multi-Tenant REST API',
    version: '1.0.0',
    description:
      'Multi-tenant Food & Beverage REST API serving a 12-outlet cloud-kitchen network on a shared MongoDB database with strict tenant isolation, JWT role-based access control (RBAC), pagination, consistent error handling, and English (`en`), Hindi (`hi`), and Gujarati (`gu`) localization from day one.',
  },
  servers: [
    {
      url: 'http://localhost:4000',
      description: 'Local Development Server',
    },
  ],
  tags: [
    { name: 'System', description: 'Service overview and health diagnostics' },
    { name: 'Auth', description: 'JWT login, refresh, and authenticated profile' },
    { name: 'Outlet', description: 'Active outlet profile for the authenticated branch' },
    { name: 'Staff', description: 'Tenant-scoped outlet staff management (OUTLET_ADMIN)' },
    { name: 'Categories', description: 'Localized menu categories for the active outlet' },
    { name: 'Menu Items', description: 'Localized menu items with dietary & price filters' },
    { name: 'Orders', description: 'Order placement and kitchen lifecycle transitions' },
    { name: 'Inventory', description: 'Branch stock tracking and low-stock monitoring' },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description:
          'JWT access token returned by POST /api/v1/auth/login. Embeds userId, outletId, and role.',
      },
    },
    parameters: {
      AcceptLanguageHeader: {
        name: 'Accept-Language',
        in: 'header',
        required: false,
        schema: { type: 'string', enum: ['en', 'hi', 'gu'], default: 'en' },
        description: 'Preferred response language: English (en), Hindi (hi), or Gujarati (gu).',
      },
      LangQueryParam: {
        name: 'lang',
        in: 'query',
        required: false,
        schema: { type: 'string', enum: ['en', 'hi', 'gu'] },
        description: 'Optional query override for response language (en, hi, gu).',
      },
    },
    schemas: {
      LocalizedText: {
        type: 'object',
        required: ['en', 'hi', 'gu'],
        properties: {
          en: { type: 'string', example: 'Smoky Paneer Tikka Bowl' },
          hi: { type: 'string', example: 'स्मोकी पनीर टिक्का बाउल' },
          gu: { type: 'string', example: 'સ્મોકી પનીર ટિક્કા બાઉલ' },
        },
      },
      PaginationMeta: {
        type: 'object',
        properties: {
          page: { type: 'integer', example: 1 },
          limit: { type: 'integer', example: 20 },
          total: { type: 'integer', example: 2 },
          totalPages: { type: 'integer', example: 1 },
          hasNext: { type: 'boolean', example: false },
          hasPrev: { type: 'boolean', example: false },
          locale: { type: 'string', enum: ['en', 'hi', 'gu'] },
          requestId: { type: 'string', format: 'uuid' },
        },
      },
      ErrorDetail: {
        type: 'object',
        properties: {
          field: { type: 'string', example: 'email' },
          code: { type: 'string', example: 'INVALID_STRING' },
          message: { type: 'string', example: 'email has an invalid format.' },
        },
      },
      ErrorResponse: {
        type: 'object',
        required: ['success', 'error'],
        properties: {
          success: { type: 'boolean', example: false },
          error: {
            type: 'object',
            required: ['code', 'message', 'locale', 'requestId'],
            properties: {
              code: { type: 'string', example: 'VALIDATION_ERROR' },
              message: { type: 'string', example: 'Request validation failed.' },
              details: {
                type: 'array',
                items: { $ref: '#/components/schemas/ErrorDetail' },
              },
              locale: { type: 'string', enum: ['en', 'hi', 'gu'] },
              requestId: { type: 'string', format: 'uuid' },
            },
          },
        },
      },
      Outlet: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          code: { type: 'string', example: 'CKX-AMD-01' },
          name: { type: 'string', example: 'CloudKitchenX Navrangpura' },
          city: { type: 'string', example: 'Ahmedabad' },
          state: { type: 'string', example: 'Gujarat' },
          address: { type: 'string' },
          phone: { type: 'string' },
          timezone: { type: 'string', example: 'Asia/Kolkata' },
          defaultLocale: { type: 'string', enum: ['en', 'hi', 'gu'] },
          isActive: { type: 'boolean' },
        },
      },
      StaffUser: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          outletId: { type: 'string' },
          name: { type: 'string' },
          email: { type: 'string', format: 'email' },
          role: {
            type: 'string',
            enum: ['OUTLET_ADMIN', 'KITCHEN_MANAGER', 'KITCHEN_STAFF', 'CASHIER'],
          },
          preferredLocale: { type: 'string', enum: ['en', 'hi', 'gu'] },
          isActive: { type: 'boolean' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      MenuCategory: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          outletId: { type: 'string' },
          slug: { type: 'string', example: 'signature-bowls' },
          name: { type: 'string', example: 'Signature Bowls' },
          description: { type: 'string', nullable: true },
          nameI18n: { $ref: '#/components/schemas/LocalizedText' },
          descriptionI18n: { $ref: '#/components/schemas/LocalizedText', nullable: true },
          sortOrder: { type: 'integer' },
          isActive: { type: 'boolean' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      MenuItem: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          outletId: { type: 'string' },
          categoryId: { type: 'string' },
          sku: { type: 'string', example: 'BOWL-PNR-01' },
          name: { type: 'string' },
          description: { type: 'string', nullable: true },
          nameI18n: { $ref: '#/components/schemas/LocalizedText' },
          descriptionI18n: { $ref: '#/components/schemas/LocalizedText', nullable: true },
          pricePaise: { type: 'integer', example: 24900 },
          dietaryType: { type: 'string', enum: ['VEG', 'NON_VEG', 'EGG', 'VEGAN', 'JAIN'] },
          dietaryLabel: { type: 'string', example: 'Vegetarian' },
          prepTimeMins: { type: 'integer', example: 15 },
          isAvailable: { type: 'boolean' },
          imageUrl: { type: 'string', nullable: true, example: '/ui/images/dish-bowl.svg' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      Order: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          outletId: { type: 'string' },
          orderNumber: { type: 'string', example: 'ORD-20261230-A1B2C3' },
          status: {
            type: 'string',
            enum: ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'],
          },
          statusLabel: { type: 'string', example: 'Pending' },
          approvalStatus: {
            type: 'string',
            enum: ['NOT_REQUIRED', 'PENDING_APPROVAL', 'APPROVED', 'REJECTED'],
          },
          approvalStatusLabel: { type: 'string', example: 'Waiting for Approval' },
          approvedById: { type: 'string', nullable: true },
          approvedAt: { type: 'string', format: 'date-time', nullable: true },
          rejectionReason: { type: 'string', nullable: true },
          channel: { type: 'string', enum: ['DIRECT', 'ZOMATO', 'SWIGGY', 'PHONE'] },
          customerName: { type: 'string' },
          customerPhone: { type: 'string', nullable: true },
          notes: { type: 'string', nullable: true },
          items: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                menuItemId: { type: 'string' },
                sku: { type: 'string' },
                name: { type: 'string' },
                nameI18n: { $ref: '#/components/schemas/LocalizedText' },
                quantity: { type: 'integer' },
                unitPricePaise: { type: 'integer' },
                subtotalPaise: { type: 'integer' },
                specialInstructions: { type: 'string', nullable: true },
              },
            },
          },
          totalPaise: { type: 'integer' },
          createdById: { type: 'string' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      InventoryItem: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          outletId: { type: 'string' },
          sku: { type: 'string', example: 'INV-PANEER-01' },
          name: { type: 'string' },
          nameI18n: { $ref: '#/components/schemas/LocalizedText' },
          unit: { type: 'string', enum: ['KG', 'GRAM', 'LITER', 'ML', 'PIECE', 'PACKET'] },
          stockQty: { type: 'number', example: 25 },
          reorderLevel: { type: 'number', example: 5 },
          isLowStock: { type: 'boolean', example: false },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
    },
    responses: {
      BadRequestError: {
        description: 'Validation or bad request error',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } },
        },
      },
      UnauthorizedError: {
        description: 'Missing, invalid, or expired JWT token',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } },
        },
      },
      ForbiddenError: {
        description: 'Insufficient role permissions or cross-tenant override rejected',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } },
        },
      },
      NotFoundError: {
        description: 'Resource not found within the authenticated outlet',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } },
        },
      },
      ConflictError: {
        description: 'Duplicate unique key, email collision, or dependent resource conflict',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } },
        },
      },
      TooManyRequestsError: {
        description: 'Rate limit or unapproved customer order cap exceeded',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } },
        },
      },
      InternalError: {
        description: 'Unexpected internal server error',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } },
        },
      },
    },
  },
  paths: {
    '/': {
      get: {
        tags: ['System'],
        summary: 'API overview and endpoint directory',
        parameters: commonLocaleParams,
        responses: {
          '200': { description: 'Localized API status and endpoint directory' },
        },
      },
    },
    '/api/v1/health': {
      get: {
        tags: ['System'],
        summary: 'Health check with optional MongoDB connectivity ping',
        parameters: [
          ...commonLocaleParams,
          {
            name: 'checkDb',
            in: 'query',
            schema: { type: 'boolean', default: false },
            description: 'Set true to run a live MongoDB ping check.',
          },
        ],
        responses: {
          '200': { description: 'Service is healthy' },
          '503': { description: 'Database unavailable when checkDb=true' },
        },
      },
    },
    '/api/v1/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Authenticate outlet staff and obtain JWT access & refresh tokens',
        parameters: commonLocaleParams,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  outletCode: {
                    type: 'string',
                    example: 'CKX-AMD-01',
                    description: 'Optional unless the same email exists in multiple outlets.',
                  },
                  email: {
                    type: 'string',
                    format: 'email',
                    example: 'admin@ckx-amd-01.cloudkitchenx.local',
                  },
                  password: { type: 'string', example: 'CloudKitchen@123' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Login successful with accessToken, refreshToken, user, and outlet' },
          '400': { $ref: '#/components/responses/BadRequestError' },
          '401': { $ref: '#/components/responses/UnauthorizedError' },
          '403': { $ref: '#/components/responses/ForbiddenError' },
          '429': { $ref: '#/components/responses/TooManyRequestsError' },
        },
      },
    },
    '/api/v1/auth/config': {
      get: {
        tags: ['Auth'],
        summary: 'Public authentication UI feature flags',
        parameters: commonLocaleParams,
        responses: {
          '200': { description: 'Safe auth feature flags (allowPublicBranchRegistration, demoMode)' },
        },
      },
    },
    '/api/v1/auth/customer-signup': {
      post: {
        tags: ['Auth'],
        summary: 'Create a least-privilege customer account (no restaurant selection required)',
        parameters: commonLocaleParams,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email', 'password'],
                additionalProperties: false,
                properties: {
                  outletCode: {
                    type: 'string',
                    example: 'CKX-AMD-01',
                    description: 'Optional initial restaurant to browse; defaults to first active outlet.',
                  },
                  name: { type: 'string', example: 'Aarav Patel' },
                  email: { type: 'string', format: 'email', example: 'aarav@example.com' },
                  password: { type: 'string', minLength: 8, example: 'Customer@123' },
                  preferredLocale: { type: 'string', enum: ['en', 'hi', 'gu'], default: 'en' },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Customer account created with JWT tokens (role fixed to CUSTOMER)' },
          '400': { $ref: '#/components/responses/BadRequestError' },
          '403': { $ref: '#/components/responses/ForbiddenError' },
          '404': { $ref: '#/components/responses/NotFoundError' },
          '409': { $ref: '#/components/responses/ConflictError' },
          '429': { $ref: '#/components/responses/TooManyRequestsError' },
        },
      },
    },
    '/api/v1/auth/switch-outlet': {
      post: {
        tags: ['Auth'],
        summary: 'Switch active browsing restaurant (CUSTOMER role only; 403 for staff)',
        security: bearerSecurity,
        parameters: commonLocaleParams,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['outletCode'],
                properties: {
                  outletCode: { type: 'string', example: 'CKX-MUM-05' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Updated JWT tokens and selected outlet' },
          '429': { $ref: '#/components/responses/TooManyRequestsError' },
          ...standardAuthErrorResponses,
        },
      },
    },
    '/api/v1/auth/outlets': {
      get: {
        tags: ['Auth'],
        summary: 'List active cloud-kitchen outlets available for sign-in',
        parameters: commonLocaleParams,
        responses: {
          '200': { description: 'Active outlet directory' },
        },
      },
    },
    '/api/v1/auth/register-branch': {
      post: {
        tags: ['Auth'],
        summary:
          'Register a new isolated cloud-kitchen branch with its initial OUTLET_ADMIN (disabled by default; requires ALLOW_PUBLIC_BRANCH_REGISTRATION=true)',
        parameters: commonLocaleParams,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: [
                  'code',
                  'name',
                  'city',
                  'state',
                  'address',
                  'phone',
                  'adminName',
                  'adminEmail',
                  'adminPassword',
                ],
                properties: {
                  code: { type: 'string', example: 'CKX-RJT-13' },
                  name: { type: 'string', example: 'CloudKitchenX Rajkot' },
                  city: { type: 'string', example: 'Rajkot' },
                  state: { type: 'string', example: 'Gujarat' },
                  address: { type: 'string', example: '150 Feet Ring Road, Rajkot 360005' },
                  phone: { type: 'string', example: '+91-281-4001-0113' },
                  defaultLocale: { type: 'string', enum: ['en', 'hi', 'gu'], default: 'en' },
                  adminName: { type: 'string', example: 'Rajkot Outlet Admin' },
                  adminEmail: { type: 'string', format: 'email' },
                  adminPassword: { type: 'string', minLength: 8 },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'New branch and OUTLET_ADMIN created with JWT tokens' },
          '400': { $ref: '#/components/responses/BadRequestError' },
          '403': { $ref: '#/components/responses/ForbiddenError' },
          '409': { $ref: '#/components/responses/ConflictError' },
        },
      },
    },
    '/api/v1/auth/refresh': {
      post: {
        tags: ['Auth'],
        summary: 'Issue fresh access and refresh tokens from a valid refresh token',
        parameters: commonLocaleParams,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['refreshToken'],
                properties: {
                  refreshToken: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Tokens refreshed' },
          '400': { $ref: '#/components/responses/BadRequestError' },
          '401': { $ref: '#/components/responses/UnauthorizedError' },
          '403': { $ref: '#/components/responses/ForbiddenError' },
        },
      },
    },
    '/api/v1/auth/me': {
      get: {
        tags: ['Auth'],
        summary: 'Get authenticated user profile, effective permissions, and outlet summary',
        security: bearerSecurity,
        parameters: commonLocaleParams,
        responses: {
          '200': { description: 'Authenticated user and outlet details' },
          '401': { $ref: '#/components/responses/UnauthorizedError' },
          '403': { $ref: '#/components/responses/ForbiddenError' },
        },
      },
    },
    '/api/v1/outlet/me': {
      get: {
        tags: ['Outlet'],
        summary: 'Get full details of the authenticated user outlet',
        security: bearerSecurity,
        parameters: commonLocaleParams,
        responses: {
          '200': { description: 'Active outlet profile' },
          '401': { $ref: '#/components/responses/UnauthorizedError' },
          '403': { $ref: '#/components/responses/ForbiddenError' },
          '404': { $ref: '#/components/responses/NotFoundError' },
        },
      },
    },
    '/api/v1/staff': {
      get: {
        tags: ['Staff'],
        summary: 'List staff belonging strictly to the authenticated outlet (OUTLET_ADMIN)',
        security: bearerSecurity,
        parameters: [
          ...paginationQueryParams,
          {
            name: 'role',
            in: 'query',
            schema: {
              type: 'string',
              enum: ['OUTLET_ADMIN', 'KITCHEN_MANAGER', 'KITCHEN_STAFF', 'CASHIER'],
            },
          },
          { name: 'isActive', in: 'query', schema: { type: 'boolean' } },
          { name: 'search', in: 'query', schema: { type: 'string' } },
          {
            name: 'sortBy',
            in: 'query',
            schema: { type: 'string', enum: ['createdAt', 'name', 'role'], default: 'createdAt' },
          },
        ],
        responses: {
          '200': { description: 'Paginated outlet staff list' },
          ...standardAuthErrorResponses,
        },
      },
      post: {
        tags: ['Staff'],
        summary: 'Create a new staff user within the authenticated outlet (OUTLET_ADMIN)',
        security: bearerSecurity,
        parameters: commonLocaleParams,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email', 'password', 'role'],
                properties: {
                  name: { type: 'string', example: 'Meera Joshi' },
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string', minLength: 8 },
                  role: {
                    type: 'string',
                    enum: ['OUTLET_ADMIN', 'KITCHEN_MANAGER', 'KITCHEN_STAFF', 'CASHIER'],
                  },
                  preferredLocale: { type: 'string', enum: ['en', 'hi', 'gu'], default: 'en' },
                  isActive: { type: 'boolean', default: true },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Staff member created' },
          ...standardAuthErrorResponses,
        },
      },
    },
    '/api/v1/staff/{id}': {
      get: {
        tags: ['Staff'],
        summary: 'Get a staff member by ID within the authenticated outlet (OUTLET_ADMIN)',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        responses: {
          '200': { description: 'Staff member details' },
          ...standardAuthErrorResponses,
        },
      },
      patch: {
        tags: ['Staff'],
        summary: 'Update a staff member within the authenticated outlet (OUTLET_ADMIN)',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  role: {
                    type: 'string',
                    enum: ['OUTLET_ADMIN', 'KITCHEN_MANAGER', 'KITCHEN_STAFF', 'CASHIER'],
                  },
                  preferredLocale: { type: 'string', enum: ['en', 'hi', 'gu'] },
                  isActive: { type: 'boolean' },
                  password: { type: 'string', minLength: 8 },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Staff member updated' },
          ...standardAuthErrorResponses,
        },
      },
      delete: {
        tags: ['Staff'],
        summary: 'Delete a staff member within the authenticated outlet (OUTLET_ADMIN)',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        responses: {
          '200': { description: 'Staff member deleted' },
          ...standardAuthErrorResponses,
        },
      },
    },
    '/api/v1/categories': {
      get: {
        tags: ['Categories'],
        summary: 'List localized menu categories for the authenticated outlet',
        security: bearerSecurity,
        parameters: [
          ...paginationQueryParams,
          { name: 'isActive', in: 'query', schema: { type: 'boolean' } },
          { name: 'search', in: 'query', schema: { type: 'string' } },
          {
            name: 'sortBy',
            in: 'query',
            schema: { type: 'string', enum: ['sortOrder', 'createdAt', 'slug'], default: 'sortOrder' },
          },
        ],
        responses: {
          '200': { description: 'Paginated localized categories' },
          ...standardAuthErrorResponses,
        },
      },
      post: {
        tags: ['Categories'],
        summary: 'Create a menu category (OUTLET_ADMIN, KITCHEN_MANAGER)',
        security: bearerSecurity,
        parameters: commonLocaleParams,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['slug', 'nameI18n'],
                properties: {
                  slug: { type: 'string', example: 'desserts' },
                  nameI18n: { $ref: '#/components/schemas/LocalizedText' },
                  descriptionI18n: { $ref: '#/components/schemas/LocalizedText' },
                  sortOrder: { type: 'integer', default: 0 },
                  isActive: { type: 'boolean', default: true },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Category created' },
          ...standardAuthErrorResponses,
        },
      },
    },
    '/api/v1/categories/{id}': {
      get: {
        tags: ['Categories'],
        summary: 'Get a menu category by ID within the authenticated outlet',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        responses: {
          '200': { description: 'Category details' },
          ...standardAuthErrorResponses,
        },
      },
      patch: {
        tags: ['Categories'],
        summary: 'Update a menu category (OUTLET_ADMIN, KITCHEN_MANAGER)',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  slug: { type: 'string' },
                  nameI18n: { $ref: '#/components/schemas/LocalizedText' },
                  descriptionI18n: { $ref: '#/components/schemas/LocalizedText' },
                  sortOrder: { type: 'integer' },
                  isActive: { type: 'boolean' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Category updated' },
          ...standardAuthErrorResponses,
        },
      },
      delete: {
        tags: ['Categories'],
        summary: 'Delete an empty menu category (OUTLET_ADMIN, KITCHEN_MANAGER)',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        responses: {
          '200': { description: 'Category deleted' },
          ...standardAuthErrorResponses,
        },
      },
    },
    '/api/v1/menu-items': {
      get: {
        tags: ['Menu Items'],
        summary: 'List localized menu items with dietary, category, availability, and price filters',
        security: bearerSecurity,
        parameters: [
          ...paginationQueryParams,
          { name: 'categoryId', in: 'query', schema: { type: 'string' } },
          { name: 'isAvailable', in: 'query', schema: { type: 'boolean' } },
          {
            name: 'dietaryType',
            in: 'query',
            schema: { type: 'string', enum: ['VEG', 'NON_VEG', 'EGG', 'VEGAN', 'JAIN'] },
          },
          { name: 'minPricePaise', in: 'query', schema: { type: 'integer', minimum: 0 } },
          { name: 'maxPricePaise', in: 'query', schema: { type: 'integer', minimum: 0 } },
          { name: 'search', in: 'query', schema: { type: 'string' } },
          {
            name: 'sortBy',
            in: 'query',
            schema: {
              type: 'string',
              enum: ['createdAt', 'pricePaise', 'prepTimeMins', 'sku'],
              default: 'createdAt',
            },
          },
        ],
        responses: {
          '200': { description: 'Paginated localized menu items' },
          ...standardAuthErrorResponses,
        },
      },
      post: {
        tags: ['Menu Items'],
        summary: 'Create a menu item in a category owned by the active outlet (OUTLET_ADMIN, KITCHEN_MANAGER)',
        security: bearerSecurity,
        parameters: commonLocaleParams,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['categoryId', 'sku', 'nameI18n', 'pricePaise'],
                properties: {
                  categoryId: { type: 'string' },
                  sku: { type: 'string', example: 'THALI-GUJ-01' },
                  nameI18n: { $ref: '#/components/schemas/LocalizedText' },
                  descriptionI18n: { $ref: '#/components/schemas/LocalizedText' },
                  pricePaise: { type: 'integer', example: 29900 },
                  dietaryType: {
                    type: 'string',
                    enum: ['VEG', 'NON_VEG', 'EGG', 'VEGAN', 'JAIN'],
                    default: 'VEG',
                  },
                  prepTimeMins: { type: 'integer', default: 15 },
                  isAvailable: { type: 'boolean', default: true },
                  imageUrl: {
                    type: 'string',
                    nullable: true,
                    example: '/ui/images/dish-bowl.svg',
                    description: 'Optional http(s) URL or /ui/images/<file> path',
                  },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Menu item created' },
          ...standardAuthErrorResponses,
        },
      },
    },
    '/api/v1/menu-items/{id}': {
      get: {
        tags: ['Menu Items'],
        summary: 'Get a menu item by ID within the active outlet',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        responses: {
          '200': { description: 'Menu item details' },
          ...standardAuthErrorResponses,
        },
      },
      patch: {
        tags: ['Menu Items'],
        summary: 'Update a menu item (OUTLET_ADMIN, KITCHEN_MANAGER)',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  categoryId: { type: 'string' },
                  sku: { type: 'string' },
                  nameI18n: { $ref: '#/components/schemas/LocalizedText' },
                  descriptionI18n: { $ref: '#/components/schemas/LocalizedText' },
                  pricePaise: { type: 'integer' },
                  dietaryType: { type: 'string', enum: ['VEG', 'NON_VEG', 'EGG', 'VEGAN', 'JAIN'] },
                  prepTimeMins: { type: 'integer' },
                  isAvailable: { type: 'boolean' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Menu item updated' },
          ...standardAuthErrorResponses,
        },
      },
      delete: {
        tags: ['Menu Items'],
        summary: 'Delete a menu item (OUTLET_ADMIN, KITCHEN_MANAGER)',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        responses: {
          '200': { description: 'Menu item deleted' },
          ...standardAuthErrorResponses,
        },
      },
    },
    '/api/v1/orders': {
      get: {
        tags: ['Orders'],
        summary: 'List orders strictly for the authenticated outlet with status, channel, and date filters',
        security: bearerSecurity,
        parameters: [
          ...paginationQueryParams,
          {
            name: 'status',
            in: 'query',
            schema: {
              type: 'string',
              enum: ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'],
            },
          },
          {
            name: 'approvalStatus',
            in: 'query',
            schema: {
              type: 'string',
              enum: ['NOT_REQUIRED', 'PENDING_APPROVAL', 'APPROVED', 'REJECTED'],
            },
          },
          {
            name: 'channel',
            in: 'query',
            schema: { type: 'string', enum: ['DIRECT', 'ZOMATO', 'SWIGGY', 'PHONE'] },
          },
          { name: 'fromDate', in: 'query', schema: { type: 'string', format: 'date-time' } },
          { name: 'toDate', in: 'query', schema: { type: 'string', format: 'date-time' } },
          { name: 'search', in: 'query', schema: { type: 'string' } },
          {
            name: 'sortBy',
            in: 'query',
            schema: {
              type: 'string',
              enum: ['createdAt', 'totalPaise', 'orderNumber'],
              default: 'createdAt',
            },
          },
        ],
        responses: {
          '200': { description: 'Paginated outlet orders' },
          ...standardAuthErrorResponses,
        },
      },
      post: {
        tags: ['Orders'],
        summary: 'Place a new order (staff orders enter kitchen immediately; customer orders start as PENDING_APPROVAL)',
        security: bearerSecurity,
        parameters: commonLocaleParams,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['customerName', 'items'],
                properties: {
                  channel: {
                    type: 'string',
                    enum: ['DIRECT', 'ZOMATO', 'SWIGGY', 'PHONE'],
                    default: 'DIRECT',
                  },
                  customerName: { type: 'string', example: 'Riya Shah' },
                  customerPhone: { type: 'string', example: '+91-9876543210' },
                  notes: { type: 'string', example: 'Extra mint chutney' },
                  items: {
                    type: 'array',
                    minItems: 1,
                    items: {
                      type: 'object',
                      required: ['menuItemId', 'quantity'],
                      properties: {
                        menuItemId: { type: 'string' },
                        quantity: { type: 'integer', minimum: 1, maximum: 50 },
                        specialInstructions: { type: 'string' },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Order created with server-calculated totals' },
          '429': { $ref: '#/components/responses/TooManyRequestsError' },
          ...standardAuthErrorResponses,
        },
      },
    },
    '/api/v1/orders/{id}': {
      get: {
        tags: ['Orders'],
        summary: 'Get an order by ID within the authenticated outlet',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        responses: {
          '200': { description: 'Order details' },
          ...standardAuthErrorResponses,
        },
      },
    },
    '/api/v1/orders/{id}/approval': {
      patch: {
        tags: ['Orders'],
        summary: 'Approve or reject a customer order awaiting approval (OUTLET_ADMIN, CASHIER)',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['decision'],
                properties: {
                  decision: { type: 'string', enum: ['APPROVE', 'REJECT'] },
                  reason: { type: 'string', maxLength: 300, example: 'Out of fresh paneer today' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Customer order approved or rejected' },
          ...standardAuthErrorResponses,
        },
      },
    },
    '/api/v1/orders/{id}/status': {
      patch: {
        tags: ['Orders'],
        summary:
          'Advance order lifecycle status (OUTLET_ADMIN, KITCHEN_MANAGER, KITCHEN_STAFF)',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['status'],
                properties: {
                  status: {
                    type: 'string',
                    enum: ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'],
                  },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Order status transitioned' },
          ...standardAuthErrorResponses,
        },
      },
    },
    '/api/v1/inventory': {
      get: {
        tags: ['Inventory'],
        summary: 'List inventory items for the authenticated outlet (OUTLET_ADMIN, KITCHEN_MANAGER, KITCHEN_STAFF)',
        security: bearerSecurity,
        parameters: [
          ...paginationQueryParams,
          {
            name: 'unit',
            in: 'query',
            schema: { type: 'string', enum: ['KG', 'GRAM', 'LITER', 'ML', 'PIECE', 'PACKET'] },
          },
          { name: 'lowStockOnly', in: 'query', schema: { type: 'boolean' } },
          { name: 'search', in: 'query', schema: { type: 'string' } },
          {
            name: 'sortBy',
            in: 'query',
            schema: { type: 'string', enum: ['stockQty', 'sku', 'createdAt'], default: 'stockQty' },
          },
        ],
        responses: {
          '200': { description: 'Paginated outlet inventory items' },
          ...standardAuthErrorResponses,
        },
      },
      post: {
        tags: ['Inventory'],
        summary: 'Create an inventory item (OUTLET_ADMIN, KITCHEN_MANAGER)',
        security: bearerSecurity,
        parameters: commonLocaleParams,
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['sku', 'nameI18n', 'unit', 'stockQty', 'reorderLevel'],
                properties: {
                  sku: { type: 'string', example: 'INV-OIL-01' },
                  nameI18n: { $ref: '#/components/schemas/LocalizedText' },
                  unit: { type: 'string', enum: ['KG', 'GRAM', 'LITER', 'ML', 'PIECE', 'PACKET'] },
                  stockQty: { type: 'number', minimum: 0, example: 12 },
                  reorderLevel: { type: 'number', minimum: 0, example: 5 },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Inventory item created' },
          ...standardAuthErrorResponses,
        },
      },
    },
    '/api/v1/inventory/{id}': {
      get: {
        tags: ['Inventory'],
        summary: 'Get an inventory item by ID within the active outlet',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        responses: {
          '200': { description: 'Inventory item details' },
          ...standardAuthErrorResponses,
        },
      },
      patch: {
        tags: ['Inventory'],
        summary: 'Update inventory stock or metadata (OUTLET_ADMIN, KITCHEN_MANAGER)',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  sku: { type: 'string' },
                  nameI18n: { $ref: '#/components/schemas/LocalizedText' },
                  unit: { type: 'string', enum: ['KG', 'GRAM', 'LITER', 'ML', 'PIECE', 'PACKET'] },
                  stockQty: { type: 'number', minimum: 0 },
                  reorderLevel: { type: 'number', minimum: 0 },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Inventory item updated' },
          ...standardAuthErrorResponses,
        },
      },
      delete: {
        tags: ['Inventory'],
        summary: 'Delete an inventory item (OUTLET_ADMIN, KITCHEN_MANAGER)',
        security: bearerSecurity,
        parameters: [...commonLocaleParams, idPathParam],
        responses: {
          '200': { description: 'Inventory item deleted' },
          ...standardAuthErrorResponses,
        },
      },
    },
  },
} as const;
