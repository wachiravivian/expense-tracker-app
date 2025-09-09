// src/store/transactionSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TransactionState, Transaction, Category } from '../types/transaction';
import * as TransactionService from '../services/transactions';
import { DEFAULT_CATEGORIES } from '../constants/categories';

export const fetchTransactions = createAsyncThunk<Transaction[], string>(
  'transactions/fetchTransactions',
  async (userId) => {
    return await TransactionService.getTransactions(userId);
  }
);

export const addTransactionAsync = createAsyncThunk<
  Transaction,
  Omit<Transaction, 'id'|'createdAt'|'updatedAt'>
>('transactions/addTransaction', async (tx) => {
  return await TransactionService.addTransaction(tx);
});

export const updateTransactionAsync = createAsyncThunk<
  Transaction,
  { id: string; updates: Partial<Transaction> }
>('transactions/updateTransaction', async ({ id, updates }) => {
  return await TransactionService.updateTransaction(id, updates);
});

export const deleteTransactionAsync = createAsyncThunk<string, string>(
  'transactions/deleteTransaction',
  async (id) => {
    await TransactionService.deleteTransaction(id);
    return id;
  }
);

export const fetchCategories = createAsyncThunk<Category[]>(
  'transactions/fetchCategories',
  async () => {
    return await TransactionService.getCategories();
  }
);

export const addCategoryAsync = createAsyncThunk<Category, Omit<Category,'id'>>(
  'transactions/addCategory',
  async (cat) => {
    return await TransactionService.addCategory(cat);
  }
);

const initialState: TransactionState = {
  transactions: [],
  categories: DEFAULT_CATEGORIES.slice(), // start with defaults
  loading: false,
  error: null,
  filters: {},
};

const slice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<TransactionState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => { state.filters = {}; },
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchTransactions.fulfilled, (state, action: PayloadAction<Transaction[]>) => { state.loading = false; state.transactions = action.payload; })
      .addCase(fetchTransactions.rejected, (state, action) => { state.loading = false; state.error = action.error?.message ?? 'Failed to fetch transactions'; })

      .addCase(addTransactionAsync.pending, (state) => { state.loading = true; })
      .addCase(addTransactionAsync.fulfilled, (state, action: PayloadAction<Transaction>) => { state.loading = false; state.transactions.unshift(action.payload); })
      .addCase(addTransactionAsync.rejected, (state, action) => { state.loading = false; state.error = action.error?.message ?? 'Failed to add transaction'; })

      .addCase(updateTransactionAsync.fulfilled, (state, action: PayloadAction<Transaction>) => {
        const idx = state.transactions.findIndex(t => t.id === action.payload.id);
        if (idx !== -1) state.transactions[idx] = action.payload;
      })

      .addCase(deleteTransactionAsync.fulfilled, (state, action: PayloadAction<string>) => {
        state.transactions = state.transactions.filter(t => t.id !== action.payload);
      })

      .addCase(fetchCategories.fulfilled, (state, action: PayloadAction<Category[]>) => {
        state.categories = action.payload;
      })

      .addCase(addCategoryAsync.fulfilled, (state, action: PayloadAction<Category>) => {
        state.categories.push(action.payload);
      });
  }
});

export const { setFilters, clearFilters, clearError } = slice.actions;
export default slice.reducer;
