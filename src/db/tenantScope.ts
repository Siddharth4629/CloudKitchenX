import {
  Document,
  FilterQuery,
  Model,
  ProjectionType,
  QueryOptions,
  Types,
  UpdateQuery,
} from 'mongoose';
import { AppError } from '../errors/AppError';
import {
  InventoryItemDocument,
  InventoryItemModel,
  MenuCategoryDocument,
  MenuCategoryModel,
  MenuItemDocument,
  MenuItemModel,
  OrderDocument,
  OrderModel,
  OutletDocument,
  OutletModel,
  UserDocument,
  UserModel,
} from '../models';

export interface TenantScopedDoc extends Document {
  outletId: Types.ObjectId;
}

function toObjectId(id: string | Types.ObjectId): Types.ObjectId {
  if (id instanceof Types.ObjectId) {
    return id;
  }
  if (!Types.ObjectId.isValid(id)) {
    throw new AppError({
      statusCode: 400,
      code: 'INVALID_IDENTIFIER',
      messageKey: 'error.badRequest',
    });
  }
  return new Types.ObjectId(id);
}

/**
 * Strips any caller-supplied outletId mutation from an update payload so a
 * document can never be reassigned to a different tenant.
 */
function stripOutletIdFromUpdate<T>(update: UpdateQuery<T>): UpdateQuery<T> {
  const sanitized = { ...(update as Record<string, unknown>) };
  delete sanitized.outletId;

  if (sanitized.$set && typeof sanitized.$set === 'object') {
    const setCopy = { ...(sanitized.$set as Record<string, unknown>) };
    delete setCopy.outletId;
    sanitized.$set = setCopy;
  }

  if (sanitized.$unset && typeof sanitized.$unset === 'object') {
    const unsetCopy = { ...(sanitized.$unset as Record<string, unknown>) };
    delete unsetCopy.outletId;
    sanitized.$unset = unsetCopy;
  }

  return sanitized as UpdateQuery<T>;
}

/**
 * Tenant-enforced repository wrapper.
 * Every read, count, create, update, and delete operation unconditionally binds
 * { outletId: this.outletObjectId }, making cross-tenant data leakage impossible
 * even if a caller passes a foreign outletId inside filters or payloads.
 */
export class TenantRepository<T extends TenantScopedDoc> {
  public readonly outletObjectId: Types.ObjectId;

  constructor(
    private readonly model: Model<T>,
    outletId: string | Types.ObjectId
  ) {
    this.outletObjectId = toObjectId(outletId);
  }

  private scopeFilter(filter: FilterQuery<T> = {}): FilterQuery<T> {
    const { outletId: _ignored, ...rest } = filter as Record<string, unknown>;
    return {
      ...rest,
      outletId: this.outletObjectId,
    } as FilterQuery<T>;
  }

  async find(
    filter: FilterQuery<T> = {},
    projection?: ProjectionType<T> | null,
    options?: QueryOptions<T> | null
  ): Promise<T[]> {
    return this.model.find(this.scopeFilter(filter), projection, options).exec();
  }

  async findOne(
    filter: FilterQuery<T>,
    projection?: ProjectionType<T> | null
  ): Promise<T | null> {
    return this.model.findOne(this.scopeFilter(filter), projection).exec();
  }

  async findById(
    id: string | Types.ObjectId,
    projection?: ProjectionType<T> | null
  ): Promise<T | null> {
    if (typeof id === 'string' && !Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.model
      .findOne({ _id: toObjectId(id), outletId: this.outletObjectId } as FilterQuery<T>, projection)
      .exec();
  }

  async count(filter: FilterQuery<T> = {}): Promise<number> {
    return this.model.countDocuments(this.scopeFilter(filter)).exec();
  }

  async exists(filter: FilterQuery<T>): Promise<boolean> {
    const result = await this.model.exists(this.scopeFilter(filter)).exec();
    return result !== null;
  }

  async create(data: Omit<Record<string, unknown>, 'outletId'>): Promise<T> {
    const { outletId: _ignored, ...rest } = data as Record<string, unknown>;
    return this.model.create({
      ...rest,
      outletId: this.outletObjectId,
    });
  }

  async updateById(
    id: string | Types.ObjectId,
    update: UpdateQuery<T>,
    projection?: ProjectionType<T> | null
  ): Promise<T | null> {
    if (typeof id === 'string' && !Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.model
      .findOneAndUpdate(
        { _id: toObjectId(id), outletId: this.outletObjectId } as FilterQuery<T>,
        stripOutletIdFromUpdate(update),
        { new: true, runValidators: true, projection: projection ?? undefined }
      )
      .exec();
  }

  async deleteById(id: string | Types.ObjectId): Promise<T | null> {
    if (typeof id === 'string' && !Types.ObjectId.isValid(id)) {
      return null;
    }
    return this.model
      .findOneAndDelete({ _id: toObjectId(id), outletId: this.outletObjectId } as FilterQuery<T>)
      .exec();
  }
}

export interface TenantContext {
  readonly outletId: string;
  readonly outletObjectId: Types.ObjectId;
  getOutlet: () => Promise<OutletDocument | null>;
  users: TenantRepository<UserDocument>;
  menuCategories: TenantRepository<MenuCategoryDocument>;
  menuItems: TenantRepository<MenuItemDocument>;
  orders: TenantRepository<OrderDocument>;
  inventoryItems: TenantRepository<InventoryItemDocument>;
}

export function createTenantContext(outletId: string | Types.ObjectId): TenantContext {
  const outletObjectId = toObjectId(outletId);
  const outletIdStr = outletObjectId.toHexString();

  return {
    outletId: outletIdStr,
    outletObjectId,
    getOutlet: () => OutletModel.findById(outletObjectId).exec(),
    users: new TenantRepository<UserDocument>(UserModel, outletObjectId),
    menuCategories: new TenantRepository<MenuCategoryDocument>(MenuCategoryModel, outletObjectId),
    menuItems: new TenantRepository<MenuItemDocument>(MenuItemModel, outletObjectId),
    orders: new TenantRepository<OrderDocument>(OrderModel, outletObjectId),
    inventoryItems: new TenantRepository<InventoryItemDocument>(
      InventoryItemModel,
      outletObjectId
    ),
  };
}
