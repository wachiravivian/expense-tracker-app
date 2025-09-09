// components/AuthChecker.tsx - New component to handle auth routing
import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'expo-router';
import { RootState, AppDispatch } from '../store';
import { getCurrentUserAsync } from '../store/authSlice';
import HomeScreen from '../screens/main/HomeScreen';
import LoginScreen from '../screens/auth/LoginScreen';

const AuthChecker: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated, loading } = useSelector((state: RootState) => state.auth);
  const [initializing, setInitializing] = React.useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      await dispatch(getCurrentUserAsync());
      setInitializing(false);
    };

    initializeAuth();
  }, [dispatch]);

  if (initializing || loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.appName}>💰 Finance Tracker</Text>
        <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />
        <Text style={styles.loadingText}>Loading your financial data...</Text>
      </View>
    );
  }

  // Return the appropriate screen based on auth state
  return isAuthenticated ? <HomeScreen /> : <LoginScreen />;
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 32,
  },
  loader: {
    marginBottom: 16,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
});

export default AuthChecker;