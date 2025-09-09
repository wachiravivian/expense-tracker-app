// src/utils/categoryUtils.ts
import { Category } from '../types/transaction';
import { DEFAULT_CATEGORIES } from '../constants/categories';

export const getCategoryInfo = (categoryId: string, categories?: Category[]) => {
  const list = categories && categories.length ? categories : DEFAULT_CATEGORIES;
  const found = list.find(c => c.id === categoryId);
  if (found) return found;
  return { id: categoryId, name: categoryId, icon: '📝', color: '#AEB6BF', type: 'expense' as const };
};
