import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useOnboarding } from '../../context/OnboardingContext';

// Onboarding screens
import Step1 from '../onboarding/Step1';

const Stack = createStackNavigator();

export default function OnboardingStack() {
  const { onboardingComplete } = useOnboarding();

  console.log('OnboardingStack - onboardingComplete:', onboardingComplete); // Debug log

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!onboardingComplete ? (
        <>
          <Stack.Screen name="Step1" component={Step1} />
          <Stack.Screen name="Step2Gender" component={Step2Gender} />
          <Stack.Screen name="Step3Age" component={Step3Age} />
        </>
      ) : (
        <Stack.Screen name="App" component={AppNavigator} />
      )}
    </Stack.Navigator>
  );
}