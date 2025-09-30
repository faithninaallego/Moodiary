// app/login.jsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, SafeAreaView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [loading, setLoading] = useState(false);

  // HANDLE LOGIN FUNCTION
  const handleLogin = async () => {
    // Validation
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email');
      return;
    }

    setLoading(true);

    try {
      // Check if user exists in AsyncStorage
      const usersData = await AsyncStorage.getItem('users');
      const users = usersData ? JSON.parse(usersData) : [];

      // Find user with matching email
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (!user) {
        Alert.alert('Account Not Found', 'No account found with this email. Please sign up first.');
        setLoading(false);
        return;
      }

      // Check password
      if (user.password !== password) {
        Alert.alert('Invalid Password', 'The password you entered is incorrect.');
        setLoading(false);
        return;
      }

      // Login successful - save session
      await AsyncStorage.setItem('currentUser', JSON.stringify(user));
      await AsyncStorage.setItem('isLoggedIn', 'true');

      // Navigate to main app
      router.replace('/onboarding/Step1');

    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient
        colors={['#E88FB4', '#D77FA4', '#C66F94']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.background}
      >
        <KeyboardAvoidingView
          style={styles.content}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >

          <View style={styles.innerContent}>
            {/* Icon */}
            <View style={styles}>
              <Text style={styles}></Text>
            </View>

            {/* Title */}
            <Text style={styles.title}>Sign In</Text>
            <Text style={styles.subtitle}>Let's experience the joy of Moodiary</Text>

            {/* Email */}
            <View style={[styles.inputContainer, emailFocused && styles.inputFocused]}>
              <Image source={require('../assets/images/mail.png')} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#E8B5C8"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                onFocus={() => setEmailFocused(true)}
                onBlur={() => setEmailFocused(false)}
                editable={!loading}
              />
            </View>

            {/* Password */}
            <View style={[styles.inputContainer, passwordFocused && styles.inputFocused]}>
              <Image source={require('../assets/images/lock.png')} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor="#E8B5C8"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
                editable={!loading}
              />
            </View>

            {/* Sign In button - NOW WITH AUTHENTICATION */}
            <TouchableOpacity
              onPress={handleLogin}
              activeOpacity={0.8}
              disabled={loading}
            >
              <LinearGradient
                colors={loading ? ['#ccc', '#999'] : ['#ff6cab', '#7366ff']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.signInButton}
              >
                <Text style={styles.signInText}>
                  {loading ? 'Signing In...' : 'Sign In'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Social logins */}
            <View style={styles.socialRow}>
              <TouchableOpacity style={styles.socialIcon} disabled={loading}>
                <Image source={require('../assets/images/facebook.png')} style={styles.iconImg} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialIcon} disabled={loading}>
                <Image source={require('../assets/images/google.png')} style={styles.iconImg} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialIcon} disabled={loading}>
                <Image source={require('../assets/images/instagram.png')} style={styles.iconImg} />
              </TouchableOpacity>
            </View>

            {/* Links */}
            <View style={styles.linksRow}>
              <Text style={styles.linkText}>
                Don't have an account?{' '}
                <Text style={styles.signUpLink} onPress={() => !loading && router.push('/signup')}>Sign Up</Text>
              </Text>
              <Text style={styles.forgotLink}>Forgot your password?</Text>
            </View>
          </View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  content: {
    flex: 1,
    position: 'relative',
  },
  circlesContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  circle: {
    position: 'absolute',
    borderRadius: 1000,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  circle1: {
    width: 300,
    height: 300,
    top: -100,
    left: -100,
  },
  circle2: {
    width: 200,
    height: 200,
    bottom: -50,
    right: -50,
  },
  circle3: {
    width: 150,
    height: 150,
    top: '40%',
    right: '10%',
  },
  innerContent: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    zIndex: 10,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    color: '#ffffff',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.15)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 32,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  inputFocused: {
    borderColor: '#ffffff',
    backgroundColor: '#ffffff',
    shadowOpacity: 0.2,
  },
  inputIcon: {
    width: 20,
    height: 20,
    tintColor: '#D77FA4',
    marginRight: 12,
    resizeMode: 'contain',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1a1a1a',
    paddingVertical: 16,
    fontWeight: '500',
  },
  signInButton: {
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#b08181ff',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  signInText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 24,
  },
  socialIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  iconImg: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  linksRow: {
    alignItems: 'center',
  },
  linkText: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  signUpLink: {
    color: '#ffffff',
    fontWeight: '700',
  },
  forgotLink: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 12,
    fontWeight: '500',
  },
});