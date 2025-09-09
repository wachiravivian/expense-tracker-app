import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { LoginForm } from '../../components/Auth/LoginForm';
import { SignUpForm } from '../../components/Auth/SignUpForm';
import { ForgotPasswordForm } from '../../components/Auth/ForgotPasswordForm';

type AuthMode = 'login' | 'signup' | 'forgot';

const LoginScreen: React.FC = () => {
  const [authMode, setAuthMode] = useState<AuthMode>('login');

  const renderAuthForm = () => {
    switch (authMode) {
      case 'signup':
        return <SignUpForm onLogin={() => setAuthMode('login')} />;
      case 'forgot':
        return <ForgotPasswordForm onBackToLogin={() => setAuthMode('login')} />;
      default:
        return (
          <LoginForm
            onSignUp={() => setAuthMode('signup')}
            onForgotPassword={() => setAuthMode('forgot')}
          />
        );
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        {renderAuthForm()}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
  },
});

export default LoginScreen; // Default export