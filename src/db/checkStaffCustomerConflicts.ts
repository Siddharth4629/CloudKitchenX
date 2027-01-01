import { connectDatabase, disconnectDatabase } from './connection';
import { findStaffCustomerEmailConflicts } from './staffCustomerConflicts';

async function main(): Promise<void> {
  await connectDatabase();
  const conflicts = await findStaffCustomerEmailConflicts();

  if (conflicts.length === 0) {
    console.log('No staff/customer email conflicts found.');
    return;
  }

  console.warn(`Found ${conflicts.length} staff/customer email conflict(s) (no accounts deleted):`);
  for (const conflict of conflicts) {
    console.warn(
      `- ${conflict.email}: ${conflict.staffAccounts.length} staff account(s), ${conflict.customerAccounts.length} customer account(s)`
    );
  }
}

main()
  .catch((err) => {
    console.error('Conflict check failed:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDatabase();
  });
