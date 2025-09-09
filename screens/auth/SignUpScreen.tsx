import React from 'react';
import { SignUpForm } from '../../components/Auth/SignUpForm';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../../navigation/AuthNavigator';

type SignUpScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'SignUp'>;

type Props = {
  navigation: SignUpScreenNavigationProp;
};

const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SignUpForm
      onLogin={() => navigation.navigate('Login')}
    />
  );
};

export default SignUpScreen;
