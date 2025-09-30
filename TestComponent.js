// TestComponent.js (create this in your root directory for testing)
import React from 'react';
import { View, Text } from 'react-native';
import { useAuth } from './app/context/AuthContext';

export default function TestComponent() {
  console.log('TestComponent is rendering');
  const { user, isAuthenticated } = useAuth();
  
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Test Component</Text>
      <Text>User: {user ? user.email : 'Not logged in'}</Text>
      <Text>Authenticated: {isAuthenticated ? 'Yes' : 'No'}</Text>
    </View>
  );
}