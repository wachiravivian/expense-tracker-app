// app/index.tsx - Updated for Expo Router
import React from 'react';
import { Provider } from 'react-redux';
import { store } from '../store';
import AuthChecker from '../components/AuthChecker';

export default function Page() {
  return (
    <Provider store={store}>
      <AuthChecker />
    </Provider>
  );
}