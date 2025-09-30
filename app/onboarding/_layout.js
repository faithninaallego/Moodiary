// app/onboarding/_layout.js
import React from 'react';
import { Stack } from 'expo-router';
import { OnboardingProvider } from '../../context/OnboardingContext'; // path to your context

export default function OnboardingLayout() {
  return (
    <OnboardingProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </OnboardingProvider>
  );
}
