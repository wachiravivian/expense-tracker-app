// src/services/auth.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LoginCredentials, SignUpData, User } from '../types/auth';

const KEY_CURRENT = '@app_current_user';
const KEY_USERS = '@app_users';

async function getAllUsers(): Promise<(User & { password?: string })[]> {
  const raw = await AsyncStorage.getItem(KEY_USERS);
  return raw ? JSON.parse(raw) : [];
}

export const getCurrentUser = async (): Promise<User | null> => {
  const raw = await AsyncStorage.getItem(KEY_CURRENT);
  return raw ? JSON.parse(raw) : null;
};

export const login = async (credentials: LoginCredentials): Promise<User> => {
  const users = await getAllUsers();
  const found = users.find(u => u.email === credentials.email && u.password === credentials.password);
  if (!found) throw new Error('Invalid credentials');
  const { password, ...user } = found;
  await AsyncStorage.setItem(KEY_CURRENT, JSON.stringify(user));
  return user as User;
};

export const signUp = async (data: SignUpData): Promise<User> => {
  const users = await getAllUsers();
  if (users.some(u => u.email === data.email)) throw new Error('Email already exists');
  const now = new Date().toISOString();
  const newUser = { id: `user_${Date.now()}`, name: data.name, email: data.email, createdAt: now, password: data.password };
  users.push(newUser);
  await AsyncStorage.setItem(KEY_USERS, JSON.stringify(users));
  const { password, ...user } = newUser;
  await AsyncStorage.setItem(KEY_CURRENT, JSON.stringify(user));
  return user as User;
};

export const logout = async (): Promise<void> => {
  await AsyncStorage.removeItem(KEY_CURRENT);
};

export const forgotPassword = async (email: string): Promise<boolean> => {
  // For mock, just return true
  console.log(`Mock: forgotPassword for ${email}`);
  return true;
};

export const updateProfile = async (updates: Partial<User>): Promise<User> => {
  const currentRaw = await AsyncStorage.getItem(KEY_CURRENT);
  if (!currentRaw) throw new Error('No user logged in');
  const current = JSON.parse(currentRaw) as User;
  const updated = { ...current, ...updates };
  await AsyncStorage.setItem(KEY_CURRENT, JSON.stringify(updated));
  // Update in users list too (optional)
  return updated;
};
