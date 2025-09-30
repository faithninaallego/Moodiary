// app/_layout.js
import { Stack } from 'expo-router';
import { MoodProvider } from '../context/MoodContext';
import { UserProvider } from '../context/UserContext'; // ✅ import

export default function RootLayout() {
  return (
    <UserProvider>
      <MoodProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </MoodProvider>
    </UserProvider>
  );
}
