import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import { updateProfileAsync, logoutUser, clearError } from '../../store/authSlice';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { validateName, validateEmail } from '../../utils/validation';

export const ProfileForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const dispatch = useDispatch<AppDispatch>();
  const { user, loading, error } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleUpdateProfile = async () => {
    const newErrors: Record<string, string> = {};
    
    if (!validateName(name)) {
      newErrors.name = 'Name must be at least 2 characters long';
    }
    
    if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      await dispatch(updateProfileAsync({ name, email })).unwrap();
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (error) {
      // Error is handled by the slice
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', onPress: () => dispatch(logoutUser()) }
      ]
    );
  };

  React.useEffect(() => {
    if (error) {
      Alert.alert('Error', error, [
        { text: 'OK', onPress: () => dispatch(clearError()) }
      ]);
    }
  }, [error, dispatch]);

  if (!user) {
    return null;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Profile Settings</Text>
      <Text style={styles.subtitle}>Update your account information</Text>

      <Input
        label="Full Name"
        value={name}
        onChangeText={setName}
        error={errors.name}
        placeholder="Enter your full name"
      />

      <Input
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        error={errors.email}
        placeholder="Enter your email"
      />

      <View style={styles.accountInfo}>
        <Text style={styles.accountInfoLabel}>Account Created:</Text>
        <Text style={styles.accountInfoValue}>
          {new Date(user.createdAt).toLocaleDateString()}
        </Text>
      </View>

      <Button
        title="Update Profile"
        onPress={handleUpdateProfile}
        loading={loading}
        style={styles.updateButton}
      />

      <Button
        title="Logout"
        onPress={handleLogout}
        variant="outline"
        style={styles.logoutButton}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
  },
  accountInfo: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    marginBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  accountInfoLabel: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  accountInfoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  updateButton: {
    marginBottom: 16,
  },
  logoutButton: {
    borderColor: '#dc3545',
  },
});