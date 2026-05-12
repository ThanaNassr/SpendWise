
export type TransactionType = "income" | "expense";

export type Transaction = {
  id: string;
  title: string;
  amount: number;
  date: string; // ISO string is easier than Date for storage/API
  transaction_date: string;
  category: string;
  type: TransactionType;
};