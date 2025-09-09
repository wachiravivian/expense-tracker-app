import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store';
import { forgotPasswordAsync, clearError } from '../../store/authSlice';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { validateEmail } from '../../utils/validation';

interface ForgotPasswordFormProps {
  onBackToLogin: () => void;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({ onBackToLogin }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const { loading, error: authError } = useSelector((state: RootState) => state.auth);

  const handleForgotPassword = async () => {
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setError('');
    try {
      await dispatch(forgotPasswordAsync(email)).unwrap();
      setSuccess(true);
      Alert.alert(
        'Email Sent',
        'Password reset instructions have been sent to your email address.',
        [{ text: 'OK', onPress: onBackToLogin }]
      );
    } catch (error) {
      // Error is handled by the slice
    }
  };

  React.useEffect(() => {
    if (authError) {
      Alert.alert('Error', authError, [
        { text: 'OK', onPress: () => dispatch(clearError()) }
      ]);
    }
  }, [authError, dispatch]);

  if (success) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Check Your Email</Text>
        <Text style={styles.subtitle}>
          We've sent password reset instructions to {email}
        </Text>
        <Button
          title="Back to Sign In"
          onPress={onBackToLogin}
          style={styles.backButton}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forgot Password?</Text>
      <Text style={styles.subtitle}>
        Enter your email address and we'll send you instructions to reset your password.
      </Text>

      <Input
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        error={error}
        placeholder="Enter your email"
      />

      <Button
        title="Send Reset Link"
        onPress={handleForgotPassword}
        loading={loading}
        style={styles.resetButton}
      />

      <Button
        title="Back to Sign In"
        onPress={onBackToLogin}
        variant="outline"
        style={styles.backButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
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
    lineHeight: 22,
  },
  resetButton: {
    marginTop: 16,
  },
  backButton: {
    marginTop: 16,
  },
});