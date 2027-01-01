import { STAFF_ROLES, UserModel } from '../models';

export interface StaffCustomerConflictAccount {
  id: string;
  outletId: string;
  name: string;
  role: string;
  isActive: boolean;
}

export interface StaffCustomerEmailConflict {
  email: string;
  staffAccounts: StaffCustomerConflictAccount[];
  customerAccounts: StaffCustomerConflictAccount[];
}

/**
 * Non-destructive audit that finds any emails shared between a staff account
 * and a customer account across all outlets. Never modifies or deletes accounts.
 */
export async function findStaffCustomerEmailConflicts(): Promise<StaffCustomerEmailConflict[]> {
  const customerDocs = await UserModel.find(
    { role: 'CUSTOMER' },
    { email: 1, outletId: 1, name: 1, role: 1, isActive: 1 }
  ).exec();

  if (customerDocs.length === 0) {
    return [];
  }

  const customerByEmail = new Map<string, StaffCustomerConflictAccount[]>();
  for (const doc of customerDocs) {
    const email = doc.email.toLowerCase();
    const list = customerByEmail.get(email) ?? [];
    list.push({
      id: doc._id.toString(),
      outletId: doc.outletId.toString(),
      name: doc.name,
      role: doc.role,
      isActive: doc.isActive,
    });
    customerByEmail.set(email, list);
  }

  const staffDocs = await UserModel.find(
    {
      email: { $in: Array.from(customerByEmail.keys()) },
      role: { $in: STAFF_ROLES },
    },
    { email: 1, outletId: 1, name: 1, role: 1, isActive: 1 }
  ).exec();

  if (staffDocs.length === 0) {
    return [];
  }

  const staffByEmail = new Map<string, StaffCustomerConflictAccount[]>();
  for (const doc of staffDocs) {
    const email = doc.email.toLowerCase();
    const list = staffByEmail.get(email) ?? [];
    list.push({
      id: doc._id.toString(),
      outletId: doc.outletId.toString(),
      name: doc.name,
      role: doc.role,
      isActive: doc.isActive,
    });
    staffByEmail.set(email, list);
  }

  const conflicts: StaffCustomerEmailConflict[] = [];
  for (const [email, staffAccounts] of staffByEmail.entries()) {
    const customerAccounts = customerByEmail.get(email);
    if (customerAccounts && customerAccounts.length > 0) {
      conflicts.push({
        email,
        staffAccounts,
        customerAccounts,
      });
    }
  }

  return conflicts.sort((a, b) => a.email.localeCompare(b.email));
}
