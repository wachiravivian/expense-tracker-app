export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: Date;
  type: 'expense' | 'income';
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
  type: 'expense' | 'income';
}

export interface ExpenseStats {
  totalExpenses: number;
  totalIncome: number;
  balance: number;
  categoryBreakdown: {
    [key: string]: number;
  };
}

export interface FilterOptions {
  category?: string;
  type?: 'expense' | 'income';
  dateRange?: {
    start: Date;
    end: Date;
  };
  searchQuery?: string;
}

// Re-export all module types
export * from './auth';
export * from './budget';
export * from './goal';
export * from './analytics';
export * from './reminders';

