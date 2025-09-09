import AsyncStorage from '@react-native-async-storage/async-storage';
import { Transaction, Category } from '../types/transaction';
import { DEFAULT_CATEGORIES } from '../constants/categories';

const STORAGE_KEYS = {
  TRANSACTIONS: '@finance_tracker_transactions',
  CATEGORIES: '@finance_tracker_categories',
};

// Helper function to convert stored data back to proper Date objects
const convertStoredTransaction = (stored: any): Transaction => ({
  ...stored,
  date: new Date(stored.date),
  createdAt: new Date(stored.createdAt),
  updatedAt: new Date(stored.updatedAt),
});

// Helper function to prepare transaction for storage
const prepareTransactionForStorage = (transaction: Transaction) => ({
  ...transaction,
  date: transaction.date.toISOString(),
  createdAt: transaction.createdAt.toISOString(),
  updatedAt: transaction.updatedAt.toISOString(),
});

export const getTransactions = async (userId: string): Promise<Transaction[]> => {
  try {
    const storedTransactions = await AsyncStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    const allTransactions: any[] = storedTransactions ? JSON.parse(storedTransactions) : [];
    
    // Filter transactions for the current user and sort by date (newest first)
    return allTransactions
      .filter(t => t.userId === userId)
      .map(convertStoredTransaction)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.error('Error getting transactions:', error);
    return [];
  }
};

export const addTransaction = async (transactionData: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Promise<Transaction> => {
  try {
    const storedTransactions = await AsyncStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    const allStoredTransactions: any[] = storedTransactions ? JSON.parse(storedTransactions) : [];
    
    const newTransaction: Transaction = {
      ...transactionData,
      id: `transaction_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    // Convert to storage format and save
    const transactionForStorage = prepareTransactionForStorage(newTransaction);
    allStoredTransactions.push(transactionForStorage);
    await AsyncStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(allStoredTransactions));
    
    return newTransaction;
  } catch (error) {
    throw new Error('Failed to add transaction');
  }
};

export const updateTransaction = async (transactionId: string, updates: Partial<Transaction>): Promise<Transaction> => {
  try {
    const storedTransactions = await AsyncStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    const allStoredTransactions: any[] = storedTransactions ? JSON.parse(storedTransactions) : [];
    
    const transactionIndex = allStoredTransactions.findIndex(t => t.id === transactionId);
    if (transactionIndex === -1) {
      throw new Error('Transaction not found');
    }
    
    // Convert stored transaction back to proper format
    const existingTransaction = convertStoredTransaction(allStoredTransactions[transactionIndex]);
    
    // Apply updates
    const updatedTransaction: Transaction = {
      ...existingTransaction,
      ...updates,
      updatedAt: new Date(),
    };
    
    // Convert back to storage format and save
    const transactionForStorage = prepareTransactionForStorage(updatedTransaction);
    allStoredTransactions[transactionIndex] = transactionForStorage;
    await AsyncStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(allStoredTransactions));
    
    return updatedTransaction;
  } catch (error) {
    throw new Error('Failed to update transaction');
  }
};

export const deleteTransaction = async (transactionId: string): Promise<void> => {
  try {
    const storedTransactions = await AsyncStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    const allStoredTransactions: any[] = storedTransactions ? JSON.parse(storedTransactions) : [];
    
    const filteredTransactions = allStoredTransactions.filter(t => t.id !== transactionId);
    await AsyncStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(filteredTransactions));
  } catch (error) {
    throw new Error('Failed to delete transaction');
  }
};

export const getCategories = async (): Promise<Category[]> => {
  try {
    const storedCategories = await AsyncStorage.getItem(STORAGE_KEYS.CATEGORIES);
    if (storedCategories) {
      return JSON.parse(storedCategories);
    } else {
      // Initialize with default categories
      await AsyncStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
      return DEFAULT_CATEGORIES;
    }
  } catch (error) {
    return DEFAULT_CATEGORIES;
  }
};

export const addCategory = async (categoryData: Omit<Category, 'id'>): Promise<Category> => {
  try {
    const categories = await getCategories();
    const newCategory: Category = {
      ...categoryData,
      id: `category_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    };
    
    categories.push(newCategory);
    await AsyncStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    
    return newCategory;
  } catch (error) {
    throw new Error('Failed to add category');
  }
};