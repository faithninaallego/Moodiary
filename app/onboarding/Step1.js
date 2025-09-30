import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useOnboarding } from '../../context/OnboardingContext';
import { useUser } from '../../context/UserContext';
import { auth, db } from '../../firebaseConfig';
import { doc, setDoc } from 'firebase/firestore';

export default function Step1Name() {
  const { setUser } = useUser();
  const { answers, setAnswers } = useOnboarding();
  const [name, setName] = useState(answers?.name || '');
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();

  const handleContinue = async () => {
    if (!name.trim()) return;

    setAnswers({ ...answers, name });

    const user = auth.currentUser;

    if (user) {
      await setDoc(doc(db, 'users', user.uid), { name: name.trim() }, { merge: true });
      setUser({
        name: name.trim(),
        email: user.email,
        uid: user.uid,
      });
    }

    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient
        colors={['#f093fb', '#f5576c', '#fda085']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.background}
      >
        <KeyboardAvoidingView
          style={styles.content}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.innerContent}>
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.3)', 'rgba(255, 255, 255, 0.1)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.iconContainer}
            >
              <Text style={styles.icon}>👤</Text>
            </LinearGradient>

            <Text style={styles.title}>What should we call you?</Text>
            <Text style={styles.subtitle}>First things first, enter your nickname</Text>

            <View style={styles.inputContainer}>
              <TextInput
                style={[styles.input, isFocused && styles.inputFocused]}
                placeholder="Your name"
                value={name}
                onChangeText={setName}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholderTextColor="#B8A8D8"
                autoCorrect={false}
              />
              {name.length > 0 && (
                <Text style={styles.charCount}>{}</Text>
              )}
            </View>

            <TouchableOpacity 
              onPress={handleContinue} 
              disabled={!name.trim()}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#f5576c', '#f093fb']}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 1}}
                style={[styles.button, !name.trim() && styles.buttonDisabled]}
              >
                <Text style={styles.buttonText}>Continue</Text>
                <Text style={styles.arrow}>→</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.replace('/(tabs)')}>
              <Text style={styles.skipButton}>Skip for now</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.progressDot} />
            <View style={styles.progressDotInactive} />
            <View style={styles.progressDotInactive} />
          </View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  background: { flex: 1 },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 40,
    position: 'relative',
  },
  circlesContainer: { ...StyleSheet.absoluteFillObject, overflow: 'hidden' },
  circle: {
    position: 'absolute',
    borderRadius: 1000,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  circle1: { width: 300, height: 300, top: -100, left: -100 },
  circle2: { width: 200, height: 200, bottom: -50, right: -50 },
  circle3: { width: 150, height: 150, top: '40%', right: '10%' },
  innerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  icon: { fontSize: 50 },
  title: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    color: '#ffffff',
    marginBottom: 12,
    textShadowColor: 'rgba(0, 0, 0, 0.15)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 40,
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 24,
    position: 'relative',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    paddingHorizontal: 24,
    paddingVertical: 20,
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    textAlign: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    width: '100%',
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
    shadowRadius: 12,
  },
  charCount: {
    position: 'absolute',
    bottom: -28,
    alignSelf: 'center',
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  button: {
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 50,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginRight: 12,
  },
  arrow: { color: '#fff', fontSize: 26, fontWeight: '700' },
  skipButton: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    fontWeight: '500',
    marginTop: 20,
    textAlign: 'center',
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    zIndex: 10,
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  progressDotInactive: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
});