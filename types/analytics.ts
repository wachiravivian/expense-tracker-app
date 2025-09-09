export interface SpendingPattern {
  category: string;
  amount: number;
  percentage: number;
  trend: 'increasing' | 'decreasing' | 'stable';
}

export interface UserCluster {
  id: string;
  name: string;
  description: string;
  characteristics: string[];
}

export interface FinancialAdvice {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  category: string;
  actionable: boolean;
}