import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { ProfileForm } from '../../components/Auth/ProfileForm';

const ProfileScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ProfileForm />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
});

export default ProfileScreen; // Default export