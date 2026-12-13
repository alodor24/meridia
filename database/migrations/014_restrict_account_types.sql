-- Restringe los tipos de cuenta a efectivo, banco y billetera virtual.
-- Reasigna las cuentas existentes de tipos eliminados antes de endurecer el CHECK.
UPDATE accounts SET type = 'bank' WHERE type IN ('savings', 'investment');
UPDATE accounts SET type = 'cash' WHERE type = 'credit_card';

ALTER TABLE accounts DROP CONSTRAINT accounts_type_check;
ALTER TABLE accounts ADD CONSTRAINT accounts_type_check
  CHECK (type IN ('cash', 'bank', 'wallet'));
