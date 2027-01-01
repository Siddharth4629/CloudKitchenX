import { migration001InitialSchemaAndIndexes } from './001_initial_schema_and_indexes';
import { migration002AddCustomerRole } from './002_add_customer_role';
import { migration003MenuItemImageUrl } from './003_menu_item_image_url';
import { migration004OrderApprovalWorkflow } from './004_order_approval_workflow';
import { Migration } from './types';

export const migrations: Migration[] = [
  migration001InitialSchemaAndIndexes,
  migration002AddCustomerRole,
  migration003MenuItemImageUrl,
  migration004OrderApprovalWorkflow,
];
