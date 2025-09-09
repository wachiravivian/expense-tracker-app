// screens/main/TransactionsScreen.tsx - Updated to match component interfaces
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Modal } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import { fetchTransactions, fetchCategories } from '../../store/transactionSlice';
import { TransactionList } from '../../components/transactions/TransactionList';
import { TransactionForm } from '../../components/transactions/TransactionForm';
import { TransactionFilters } from '../../components/transactions/TransactionFilters';
import { Transaction } from '../../types/transaction';
import { Button } from '../../components/common/Button';

const TransactionsScreen: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | undefined>();

  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (user) {
      dispatch(fetchTransactions(user.id));
      dispatch(fetchCategories());
    }
  }, [dispatch, user]);

  const handleAddTransaction = () => {
    setEditingTransaction(undefined);
    setShowForm(true);
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTransaction(undefined);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingTransaction(undefined);
    if (user) {
      dispatch(fetchTransactions(user.id));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button
          title="Add Transaction"
          onPress={handleAddTransaction}
          style={styles.addButton}
        />
        <Button
          title="Filters"
          onPress={() => setShowFilters(true)}
          variant="outline"
          style={styles.filterButton}
        />
      </View>

      <TransactionList
        onEditTransaction={handleEditTransaction}
        // Removed onAddTransaction prop since it's not needed
      />

      <Modal
        visible={showForm}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <TransactionForm
          editingTransaction={editingTransaction} // Updated prop name to match interface
          onClose={handleCloseForm}
          onSuccess={handleFormSuccess}
        />
      </Modal>

      <Modal
        visible={showFilters}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <TransactionFilters
          onClose={() => setShowFilters(false)}
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    padding: 16,
    paddingBottom: 8,
    gap: 8,
  },
  addButton: {
    flex: 1,
  },
  filterButton: {
    paddingHorizontal: 20,
  },
});

export default TransactionsScreen;