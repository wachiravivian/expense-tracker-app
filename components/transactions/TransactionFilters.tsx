import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import { setFilters, clearFilters } from '../../store/transactionSlice';
import { Input } from '../common/Input';
import { Button } from '../common/Button';

interface TransactionFiltersProps {
  onClose: () => void;
}

export const TransactionFilters: React.FC<TransactionFiltersProps> = ({ onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { filters, categories } = useSelector((state: RootState) => state.transactions);

  const [searchQuery, setSearchQuery] = useState(filters.searchQuery || '');
  const [selectedType, setSelectedType] = useState<'income' | 'expense' | undefined>(filters.type);
  const [selectedCategory, setSelectedCategory] = useState(filters.category || '');

  const handleApplyFilters = () => {
    dispatch(setFilters({
      searchQuery: searchQuery.trim() || undefined,
      type: selectedType,
      category: selectedCategory || undefined,
    }));
    onClose();
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
    setSearchQuery('');
    setSelectedType(undefined);
    setSelectedCategory('');
    onClose();
  };

  const filteredCategories = categories.filter(cat => 
    !selectedType || cat.type === selectedType
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Filter Transactions</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Search */}
        <Input
          label="Search"
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search descriptions, categories, or tags..."
        />

        {/* Transaction Type */}
        <Text style={styles.sectionTitle}>Transaction Type</Text>
        <View style={styles.typeSelector}>
          <TouchableOpacity
            style={[
              styles.typeOption,
              selectedType === 'income' && styles.selectedTypeOption
            ]}
            onPress={() => setSelectedType(selectedType === 'income' ? undefined : 'income')}
          >
            <Text style={[
              styles.typeText,
              selectedType === 'income' && styles.selectedTypeText
            ]}>
              Income
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.typeOption,
              selectedType === 'expense' && styles.selectedTypeOption
            ]}
            onPress={() => setSelectedType(selectedType === 'expense' ? undefined : 'expense')}
          >
            <Text style={[
              styles.typeText,
              selectedType === 'expense' && styles.selectedTypeText
            ]}>
              Expense
            </Text>
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <Text style={styles.sectionTitle}>Category</Text>
        <View style={styles.categoriesContainer}>
          <TouchableOpacity
            style={[
              styles.categoryOption,
              !selectedCategory && styles.selectedCategoryOption
            ]}
            onPress={() => setSelectedCategory('')}
          >
            <Text style={[
              styles.categoryText,
              !selectedCategory && styles.selectedCategoryText
            ]}>
              All Categories
            </Text>
          </TouchableOpacity>
          {filteredCategories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryOption,
                selectedCategory === category.id && styles.selectedCategoryOption
              ]}
              onPress={() => setSelectedCategory(
                selectedCategory === category.id ? '' : category.id
              )}
            >
              <View style={styles.categoryContent}>
                <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                  <Text style={styles.categoryEmoji}>{category.icon}</Text>
                </View>
                <Text style={[
                  styles.categoryText,
                  selectedCategory === category.id && styles.selectedCategoryText
                ]}>
                  {category.name}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <Button
            title="Clear All"
            onPress={handleClearFilters}
            variant="outline"
            style={styles.actionButton}
          />
          <Button
            title="Apply Filters"
            onPress={handleApplyFilters}
            style={styles.actionButton}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 8,
  },
  closeText: {
    fontSize: 18,
    color: '#666',
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 12,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8,
  },
  typeOption: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  selectedTypeOption: {
    backgroundColor: '#E3F2FD',
    borderColor: '#1976D2',
  },
  typeText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  selectedTypeText: {
    color: '#1976D2',
    fontWeight: 'bold',
  },
  categoriesContainer: {
    gap: 8,
  },
  categoryOption: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  selectedCategoryOption: {
    backgroundColor: '#E3F2FD',
    borderColor: '#1976D2',
  },
  categoryContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  categoryEmoji: {
    fontSize: 16,
  },
  categoryText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  selectedCategoryText: {
    color: '#1976D2',
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 32,
  },
  actionButton: {
    flex: 1,
  },
});
