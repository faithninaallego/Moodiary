import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MoodProvider } from '../../context/MoodContext';

const primaryColor = '#E85DAD'; // softer pink to match dashboard
const inactiveColor = '#A78FB5'; // muted purple instead of gray
const barBg = '#2D1B3D'; // deeper, richer purple

export default function TabsLayout() {
  return (
    <MoodProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: primaryColor,
          tabBarInactiveTintColor: inactiveColor,
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            marginTop: 2,
          },
          tabBarShowLabel: false, // Hide labels, show only icons
          tabBarStyle: {
            backgroundColor: barBg,
            height: 65,
            paddingBottom: 1,
            paddingTop: 8,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            position: 'absolute',
            overflow: 'hidden',
            elevation: 8,
            shadowColor: '#E85DAD',
            shadowOpacity: 0.2,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: -2 },
            borderTopWidth: 0.5,
            borderTopColor: '#4A2F54',
          },
        }}
      >
        <Tabs.Screen
          name="journal"
          options={{
            title: 'Journal',
            tabBarIcon: ({ color }) => (
              <Ionicons name="book" size={35} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => (
              <Ionicons name="home" size={35} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="account"
          options={{
            title: 'Account',
            tabBarIcon: ({ color }) => (
              <Ionicons name="person" size={35} color={color} />
            ),
          }}
        />
      </Tabs>
    </MoodProvider>
  );
}