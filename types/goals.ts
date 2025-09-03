export interface FinancialGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  category: string;
  deadline: Date;
  isActive: boolean;
  type: 'personal' | 'group';
  groupMembers?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface GoalContribution {
  id: string;
  goalId: string;
  amount: number;
  date: Date;
  description?: string;
}

export interface GoalStats {
  totalGoals: number;
  activeGoals: number;
  completedGoals: number;
  totalTargetAmount: number;
  totalCurrentAmount: number;
  overallProgress: number;
  categoryBreakdown: {
    [category: string]: {
      targetAmount: number;
      currentAmount: number;
      progress: number;
      goalsCount: number;
    };
  };
}
