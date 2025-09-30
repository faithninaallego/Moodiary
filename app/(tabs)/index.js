import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Image, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useMood } from '../../context/MoodContext';
import { useUser } from '../../context/UserContext';
import { LinearGradient } from 'expo-linear-gradient';
import { auth, db } from '../../firebaseConfig';
import { collection, addDoc, onSnapshot, query, orderBy, deleteDoc, doc } from 'firebase/firestore';

export default function Dashboard() {
  const router = useRouter();
  const [highlight, setHighlight] = useState('');
  const [savedHighlights, setSavedHighlights] = useState([]);
  const { mood } = useMood();
  const { user } = useUser();

  const moodPercent = 60;

  // Testing Firestore connection
  useEffect(() => {
    console.log('Testing Firestore connection...');
    console.log('Auth user:', auth.currentUser);
    console.log('DB instance:', db);
  }, []);

  // Load highlights from Firestore
  useEffect(() => {
    const currentUser = auth.currentUser;
    if (!currentUser) return;

    const highlightsRef = collection(db, 'users', currentUser.uid, 'highlights');
    const q = query(highlightsRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setSavedHighlights(list);
    });

    return () => unsubscribe();
  }, []);

  // Handle adding highlights
  const handleAddHighlight = async () => {
    if (highlight.trim()) {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        Alert.alert('Error', 'Please log in to save highlights');
        return;
      }

      try {
        const highlightsRef = collection(db, 'users', currentUser.uid, 'highlights');
        await addDoc(highlightsRef, {
          text: highlight.trim(),
          createdAt: new Date().toISOString(),
          timestamp: new Date().toLocaleString(),
        });
        setHighlight('');
      } catch (error) {
        console.error('Error saving highlight:', error);
        Alert.alert('Error', 'Failed to save highlight. Please try again.');
      }
    }
  };

  // Handle removing highlights
  const handleRemoveHighlight = async (id) => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      Alert.alert('Error', 'Please log in first');
      return;
    }

    try {
      console.log('Deleting highlight:', id);
      const docRef = doc(db, 'users', currentUser.uid, 'highlights', id);
      await deleteDoc(docRef);
      console.log('Highlight deleted successfully');
      Alert.alert('Success', 'Highlight removed');
    } catch (error) {
      console.error('Error removing highlight:', error);
      Alert.alert('Error', `Failed to remove highlight: ${error.message}`);
    }
  };

  return (
    <LinearGradient
      colors={gradientColors}
      start={{x: 0, y: 0}} 
      end={{x: 1, y: 1}}
      style={styles.gradientContainer}
    >
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.inner}>
          {/* Header */}
          <View style={styles.header}>
            <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
            <View style={styles.headerText}>
              <Text style={styles.title}>Hi {user?.name || 'Friend'}</Text>
              <Text style={styles.subtitle}>How are you feeling today?</Text>
            </View>
          </View>

          {/* Today's Mood */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Today's Mood</Text>
            {mood && mood.moods && mood.moods.length > 0 ? (
              <View>
                <View style={styles.moodsContainer}>
                  {mood.moods.map((m, index) => (
                    <View key={index} style={styles.moodChip}>
                      <Text style={styles.moodChipEmoji}>{m.emoji}</Text>
                      <Text style={styles.moodChipLabel}>{m.label}</Text>
                    </View>
                  ))}
                </View>
                <Text style={styles.moodTimestamp}>
                  Logged at {mood.timestamp}
                </Text>
              </View>
            ) : (
              <Text style={styles.moodEmpty}>No mood logged yet.</Text>
            )}
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => router.push('/log-mood')}
            >
              <Text style={styles.primaryButtonText}>Log Today's Mood +</Text>
            </TouchableOpacity>
          </View>

          {/* Today's Highlights */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Today's Highlights</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="What made today important?"
                placeholderTextColor="#B8A3C7"
                value={highlight}
                onChangeText={setHighlight}
                multiline
                numberOfLines={2}
              />
              <TouchableOpacity 
                style={styles.addButton}
                onPress={handleAddHighlight}
              >
                <Text style={styles.addButtonText}>Add</Text>
              </TouchableOpacity>
            </View>
            
            {/* Display saved highlights */}
            {savedHighlights.length > 0 && (
              <View style={styles.highlightsList}>
                {savedHighlights.map((item) => (
                  <View key={item.id} style={styles.highlightItem}>
                    <View style={styles.highlightContent}>
                      <Text style={styles.highlightText}>{item.text}</Text>
                      <Text style={styles.highlightTime}>{item.timestamp}</Text>
                    </View>
                    <TouchableOpacity 
                      onPress={() => handleRemoveHighlight(item.id)}
                      style={styles.removeButton}
                    >
                      <Text style={styles.removeButtonText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Last Week Mood */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Your Last Week Mood</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${moodPercent}%` }]} />
            </View>
            <Text style={styles.moodText}>Normal Mood</Text>
          </View>

          {/* Bottom spacing */}
          <View style={styles.bottomSpacing} />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const gradientColors = ['#FFE5F0', '#F5E6FF', '#E6F0FF'];
const primaryColor = '#E85DAD';
const cardBg = '#FFFFFF';

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  inner: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2D1B3D',
  },
  subtitle: {
    fontSize: 15,
    color: '#7A6B8C',
    marginTop: 2,
  },
  card: {
    backgroundColor: cardBg,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#E85DAD',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: primaryColor,
    marginBottom: 12,
  },
  moodsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
    gap: 8,
  },
  moodChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5FB',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F5E0EE',
    marginRight: 8,
    marginBottom: 8,
  },
  moodChipEmoji: {
    fontSize: 20,
    marginRight: 6,
  },
  moodChipLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D1B3D',
  },
  moodTimestamp: {
    fontSize: 13,
    color: '#7A6B8C',
    marginBottom: 12,
  },
  moodEmpty: {
    fontSize: 14,
    color: '#9A8AA8',
    marginBottom: 12,
    fontStyle: 'italic',
  },
  primaryButton: {
    backgroundColor: primaryColor,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    shadowColor: primaryColor,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: '#2D1B3D',
    borderWidth: 1,
    borderColor: '#F5E0EE',
    minHeight: 48,
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  addButton: {
    backgroundColor: primaryColor,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  highlightsList: {
    marginTop: 16,
  },
  highlightItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5E0EE',
    backgroundColor: '#FFF5FB',
    borderRadius: 12,
    marginBottom: 8,
  },
  highlightContent: {
    flex: 1,
    marginRight: 12,
  },
  highlightText: {
    fontSize: 15,
    color: '#2D1B3D',
    marginBottom: 6,
    lineHeight: 22,
    fontWeight: '500',
  },
  highlightTime: {
    fontSize: 13,
    color: '#9A8AA8',
    fontWeight: '400',
  },
  removeButton: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 12,
  },
  removeButtonText: {
    color: '#DC2626',
    fontSize: 16,
    fontWeight: '700',
  },
  progressBar: {
    height: 12,
    width: '100%',
    backgroundColor: '#F5E0EE',
    borderRadius: 6,
    marginTop: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: primaryColor,
    borderRadius: 6,
  },
  moodText: {
    marginTop: 8,
    fontSize: 14,
    color: '#7A6B8C',
    fontWeight: '500',
  },
  bottomSpacing: {
    height: 20,
  },
});