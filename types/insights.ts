export interface SpendingPattern {
  category: string;
  totalSpent: number;
  averagePerTransaction: number;
  transactionCount: number;
  percentageOfTotal: number;
  trend: 'increasing' | 'decreasing' | 'stable';
}

export interface UserProfile {
  id: string;
  spendingStyle: 'saver' | 'spender' | 'balanced';
  topCategories: string[];
  averageMonthlySpending: number;
  savingsRate: number;
  riskLevel: 'low' | 'medium' | 'high';
}

export interface AIInsight {
  id: string;
  type: 'spending_pattern' | 'budget_optimization' | 'savings_opportunity' | 'risk_warning';
  title: string;
  message: string;
  category?: string;
  impact: 'positive' | 'negative' | 'neutral';
  confidence: number; // 0-100
  createdAt: Date;
  isRead: boolean;
}

export interface InsightStats {
  totalInsights: number;
  unreadInsights: number;
  positiveInsights: number;
  negativeInsights: number;
  averageConfidence: number;
}
