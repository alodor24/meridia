import { Account, Category, TransactionType } from "@meridia/shared";

export interface CreateTransactionPayload {
  accountId: string;
  categoryId: string;
  type: TransactionType;
  amount: number;
  date: string;
  note?: string;
}

export interface UpdateTransactionPayload {
  id: string;
  payload: Partial<CreateTransactionPayload>;
}

export interface Filters {
  from: string;
  to: string;
  accountId: string;
  categoryId: string;
  type: "" | TransactionType;
}

export interface TransactionFilterProps {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  accounts: Account[];
  categories: Category[];
  hasFilters: boolean;
  resetFilters: () => void;
}
