// app/signup.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Checkbox from 'expo-checkbox';
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { LinearGradient } from 'expo-linear-gradient';

export default function SignupScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [confirmFocused, setConfirmFocused] = useState(false);

  const handleSignup = async () => {
    if (!email || !password || !confirmPassword) {
      setErrorMsg('Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match');
      return;
    }
    if (!agree) {
      setErrorMsg('You must agree to the terms and conditions');
      return;
    }
    setErrorMsg('');

    try {
      setLoading(true);
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      router.replace('/onboarding/Step1');
    } catch (error) {
      setErrorMsg(error.message);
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
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          
          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Icon */}
            <View style={styles}>
              <Text style={styles.icon}></Text>
            </View>

            <Text style={styles.title}>Sign Up</Text>
            <Text style={styles.subtitle}>Sign up in 1 minute for free!</Text>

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
              />
            </View>

            {/* Confirm Password */}
            <View
              style={[
                styles.inputContainer,
                confirmFocused && styles.inputFocused,
                password !== confirmPassword && confirmPassword !== '' && styles.inputError,
              ]}
            >
              <Image source={require('../assets/images/lock.png')} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Confirm your password"
                placeholderTextColor="#E8B5C8"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                onFocus={() => setConfirmFocused(true)}
                onBlur={() => setConfirmFocused(false)}
              />
            </View>

            {password !== confirmPassword && confirmPassword !== '' && (
              <Text style={styles.errorText}>ERROR: Passwords do not match!</Text>
            )}
            {errorMsg && password === confirmPassword && (
              <Text style={styles.errorText}>{errorMsg}</Text>
            )}

            {/* Checkbox */}
            <View style={styles.checkboxRow}>
              <Checkbox
                value={agree}
                onValueChange={setAgree}
                color={agree ? '#ffffff' : 'rgba(255, 255, 255, 0.5)'}
                style={styles.checkbox}
              />
              <Text style={styles.checkboxText}>I agree to the Terms & Conditions</Text>
            </View>

            {/* Sign Up button */}
            <TouchableOpacity 
              onPress={handleSignup} 
              disabled={loading}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#ff6cab', '#7366ff']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.signUpButton, loading && styles.buttonDisabled]}
              >
                <Text style={styles.signUpText}>{loading ? 'Signing up…' : 'Sign Up'}</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Already have account */}
            <View style={styles.linksRow}>
              <Text style={styles.linkText}>
                Already have an account?{' '}
                <Text style={styles.signInLink} onPress={() => router.push('/login')}>
                  Sign In
                </Text>
              </Text>
            </View>
          </ScrollView>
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
  keyboardView: {
    flex: 1,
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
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
  inputError: {
    borderColor: '#ff4444',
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
  errorText: {
    color: '#ff4444',
    fontSize: 13,
    marginBottom: 12,
    paddingLeft: 4,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  checkbox: {
    borderRadius: 6,
  },
  checkboxText: {
    marginLeft: 12,
    color: 'rgba(255, 255, 255, 0.95)',
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
  signUpButton: {
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  signUpText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  linksRow: {
    alignItems: 'center',
  },
  linkText: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  signInLink: {
    color: '#ffffff',
    fontWeight: '700',
  },
});