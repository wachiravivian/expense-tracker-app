// src/constants/categories.ts
import { Category } from '../types/transaction';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'food', name: 'Food & Dining', type: 'expense', icon: '🍕', color: '#FF6B6B' },
  { id: 'transport', name: 'Transport', type: 'expense', icon: '🚗', color: '#4ECDC4' },
  { id: 'shopping', name: 'Shopping', type: 'expense', icon: '🛍️', color: '#45B7D1' },
  { id: 'entertainment', name: 'Entertainment', type: 'expense', icon: '🎬', color: '#96CEB4' },
  { id: 'bills', name: 'Bills & Utilities', type: 'expense', icon: '💡', color: '#FFEAA7' },
  { id: 'healthcare', name: 'Healthcare', type: 'expense', icon: '🏥', color: '#DDA0DD' },
  { id: 'education', name: 'Education', type: 'expense', icon: '📚', color: '#98D8C8' },
  { id: 'travel', name: 'Travel', type: 'expense', icon: '✈️', color: '#F7DC6F' },
  { id: 'rent', name: 'Rent/Housing', type: 'expense', icon: '🏠', color: '#BB8FCE' },
  { id: 'other-expense', name: 'Other', type: 'expense', icon: '📝', color: '#AEB6BF' },

  { id: 'salary', name: 'Salary', type: 'income', icon: '💼', color: '#2ECC71' },
  { id: 'freelance', name: 'Freelance', type: 'income', icon: '💻', color: '#27AE60' },
  { id: 'business', name: 'Business', type: 'income', icon: '🏢', color: '#229954' },
  { id: 'investment', name: 'Investment', type: 'income', icon: '📈', color: '#1E8449' },
  { id: 'gift', name: 'Gift', type: 'income', icon: '🎁', color: '#196F3D' },
  { id: 'refund', name: 'Refund', type: 'income', icon: '💰', color: '#145A32' },
  { id: 'other-income', name: 'Other', type: 'income', icon: '📝', color: '#0E4B27' },
];
