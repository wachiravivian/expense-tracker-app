import React from 'react';
import { ForgotPasswordForm } from '../../components/Auth/ForgotPasswordForm';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../../navigation/AuthNavigator';

type ForgotPasswordScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'ForgotPassword'>;

type Props = {
  navigation: ForgotPasswordScreenNavigationProp;
};

const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <ForgotPasswordForm
      onBackToLogin={() => navigation.navigate('Login')}
    />
  );
};

export default ForgotPasswordScreen;
export { ForgotPasswordScreen };