export interface Budget {
  id: string;
  category: string;
  amount: number;
  spent: number;
  period: 'monthly' | 'weekly' | 'yearly';
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  warningThreshold: number; // percentage
}

export interface BudgetAlert {
  id: string;
  budgetId: string;
  type: 'warning' | 'exceeded';
  message: string;
  isRead: boolean;
  createdAt: Date;
}

export interface BudgetStats {
  totalBudget: number;
  totalSpent: number;
  remaining: number;
  utilizationPercentage: number;
  categoryBreakdown: {
    [category: string]: {
      budget: number;
      spent: number;
      remaining: number;
      percentage: number;
    };
  };
}
