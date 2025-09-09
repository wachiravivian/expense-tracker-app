// types/transaction.ts - Updated to handle Date properly
export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  description: string;
  category: string;
  type: 'income' | 'expense';
  date: Date; // Keep as Date object for consistency
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  type: 'income' | 'expense';
  icon: string;
  color: string;
}

export interface TransactionState {
  transactions: Transaction[];
  categories: Category[];
  loading: boolean;
  error: string | null;
  filters: {
    type?: 'income' | 'expense';
    category?: string;
    dateFrom?: Date;
    dateTo?: Date;
    searchQuery?: string;
  };
}