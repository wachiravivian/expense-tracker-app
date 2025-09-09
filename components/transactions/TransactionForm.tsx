import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import { addTransactionAsync, updateTransactionAsync } from '../../store/transactionSlice';
import { Transaction } from '../../types/transaction';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { CategoryPicker } from './CategoryPicker';

interface TransactionFormProps {
  editingTransaction?: Transaction;
  onClose: () => void;
  onSuccess: () => void;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({
  editingTransaction,
  onClose,
  onSuccess,
}) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [date, setDate] = useState(new Date());
  const [tags, setTags] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.transactions);
  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (editingTransaction) {
      setAmount(editingTransaction.amount.toString());
      setDescription(editingTransaction.description);
      setCategory(editingTransaction.category);
      setType(editingTransaction.type);
      setDate(new Date(editingTransaction.date));
      setTags(editingTransaction.tags ? editingTransaction.tags.join(', ') : '');
    }
  }, [editingTransaction]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }

    if (!description.trim()) {
      newErrors.description = 'Please enter a description';
    }

    if (!category) {
      newErrors.category = 'Please select a category';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm() || !user) {
      return;
    }

    const parsedTags = tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    try {
      if (editingTransaction) {
        // For updates, we need to match the Partial<Transaction> type
        const updates: Partial<Transaction> = {
          amount: parseFloat(amount),
          description: description.trim(),
          category,
          type,
          date,
          tags: parsedTags.length > 0 ? parsedTags : undefined,
        };

        await dispatch(updateTransactionAsync({
          id: editingTransaction.id,
          updates,
        })).unwrap();
        Alert.alert('Success', 'Transaction updated successfully!');
      } else {
        // For new transactions, create the proper structure
        const newTransactionData: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'> = {
          userId: user.id,
          amount: parseFloat(amount),
          description: description.trim(),
          category,
          type,
          date,
          tags: parsedTags.length > 0 ? parsedTags : undefined,
        };

        await dispatch(addTransactionAsync(newTransactionData)).unwrap();
        Alert.alert('Success', 'Transaction added successfully!');
      }
      onSuccess();
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to save transaction');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
        </Text>
      </View>

      <View style={styles.typeSelector}>
        <Button
          title="Income"
          onPress={() => setType('income')}
          variant={type === 'income' ? 'primary' : 'outline'}
          style={StyleSheet.flatten([styles.typeButton, { marginRight: 8 }])}
        />
        <Button
          title="Expense"
          onPress={() => setType('expense')}
          variant={type === 'expense' ? 'primary' : 'outline'}
          style={styles.typeButton}
        />
      </View>

      <Input
        label="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="decimal-pad"
        placeholder="0.00"
        error={errors.amount}
      />

      <Input
        label="Description"
        value={description}
        onChangeText={setDescription}
        placeholder="What was this transaction for?"
        error={errors.description}
      />

      <CategoryPicker
        selectedCategory={category}
        onSelectCategory={setCategory}
        transactionType={type}
        error={errors.category}
      />

      <Input
        label="Tags (optional)"
        value={tags}
        onChangeText={setTags}
        placeholder="food, restaurant, lunch (comma separated)"
      />

      <View style={styles.buttonContainer}>
        <Button
          title="Cancel"
          onPress={onClose}
          variant="outline"
          style={styles.cancelButton}
        />
        <Button
          title={editingTransaction ? 'Update' : 'Add'}
          onPress={handleSubmit}
          loading={loading}
          style={styles.submitButton}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  contentContainer: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  typeSelector: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 8, // Use gap instead of margin
  },
  typeButton: {
    flex: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 32,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
  },
  submitButton: {
    flex: 1,
  },
});

// Even simpler fix - Just separate the styles completely
// Updated TransactionForm.tsx with individual style objects
const alternativeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  contentContainer: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  typeSelector: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  typeButton: {
    flex: 1,
  },
  typeButtonWithMargin: {
    flex: 1,
    marginRight: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 32,
  },
  cancelButton: {
    flex: 1,
    marginRight: 6,
  },
  submitButton: {
    flex: 1,
    marginLeft: 6,
  },
});