import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useMood } from '../context/MoodContext';
import { LinearGradient } from 'expo-linear-gradient';
import { auth } from '../firebaseConfig';

export default function LogMood() {
  useEffect(() => {
    console.log('Current user in LogMood:', auth.currentUser);
  }, []);
  
  const router = useRouter();
  const { setMood } = useMood(); // This now refers to logMood in the context
  const [selectedMoods, setSelectedMoods] = useState([]);

  const moods = [
    { id: 'amazing', emoji: '🤩', label: 'Amazing', color: ['#FCD34D', '#F59E0B'] },
    { id: 'happy', emoji: '😊', label: 'Happy', color: ['#86EFAC', '#22C55E'] },
    { id: 'good', emoji: '😌', label: 'Good', color: ['#93C5FD', '#3B82F6'] },
    { id: 'okay', emoji: '😐', label: 'Okay', color: ['#C4B5FD', '#8B5CF6'] },
    { id: 'sad', emoji: '😢', label: 'Sad', color: ['#BAE6FD', '#0EA5E9'] },
    { id: 'angry', emoji: '😠', label: 'Angry', color: ['#FCA5A5', '#EF4444'] },
    { id: 'anxious', emoji: '😰', label: 'Anxious', color: ['#FED7AA', '#F97316'] },
    { id: 'tired', emoji: '😴', label: 'Tired', color: ['#D1D5DB', '#6B7280'] },
  ];

  const handleMoodToggle = (mood) => {
    setSelectedMoods((prev) => {
      const isSelected = prev.some(m => m.id === mood.id);
      if (isSelected) {
        return prev.filter(m => m.id !== mood.id);
      } else {
        return [...prev, mood];
      }
    });
  };

  const handleSaveMoods = async () => {
    if (selectedMoods.length > 0) {
      try {
        await setMood({
          moods: selectedMoods,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          date: new Date().toISOString(),
        });
        router.back();
      } catch (error) {
        console.error('Error saving mood:', error);
        alert('Failed to save mood. Please try again.');
      }
    }
  };

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <LinearGradient
            colors={['#F472B6', '#A855F7']}
            style={styles.iconGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.iconText}>💭</Text>
          </LinearGradient>
          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>How are you feeling?</Text>
            <Text style={styles.subtitle}>Select all moods that apply</Text>
          </View>
        </View>

        <Text style={styles.date}>{today}</Text>

        {/* Selection Counter */}
        {selectedMoods.length > 0 && (
          <View style={styles.selectionBadge}>
            <Text style={styles.selectionText}>
              {selectedMoods.length} mood{selectedMoods.length > 1 ? 's' : ''} selected
            </Text>
          </View>
        )}

        {/* Mood Grid */}
        <View style={styles.moodGrid}>
          {moods.map((mood) => {
            const isSelected = selectedMoods.some(m => m.id === mood.id);
            return (
              <TouchableOpacity
                key={mood.id}
                onPress={() => handleMoodToggle(mood)}
                activeOpacity={0.7}
                style={styles.moodCardWrapper}
              >
                <View style={[styles.moodCard, isSelected && styles.moodCardSelected]}>
                  <LinearGradient
                    colors={mood.color}
                    style={styles.moodGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                  </LinearGradient>
                  <Text style={styles.moodLabel}>{mood.label}</Text>
                  {isSelected && (
                    <View style={styles.checkmark}>
                      <Text style={styles.checkmarkText}>✓</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>💡</Text>
          <View style={styles.infoTextContainer}>
            <Text style={styles.infoTitle}>Multiple moods are normal!</Text>
            <Text style={styles.infoText}>
              You can feel multiple emotions at once. Select all that describe how you're feeling right now.
            </Text>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Save Button - Fixed at bottom */}
      {selectedMoods.length > 0 && (
        <View style={styles.saveButtonContainer}>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSaveMoods}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#F472B6', '#A855F7']}
              style={styles.saveButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.saveButtonText}>
                Save {selectedMoods.length} Mood{selectedMoods.length > 1 ? 's' : ''}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF4FF',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconGradient: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: {
    fontSize: 28,
  },
  headerTextContainer: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  date: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 16,
  },
  selectionBadge: {
    backgroundColor: '#F472B6',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 16,
    shadowColor: '#F472B6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  selectionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  moodCardWrapper: {
    width: '48%',
    marginBottom: 16,
  },
  moodCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FBCFE8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    position: 'relative',
  },
  moodCardSelected: {
    borderColor: '#F472B6',
    borderWidth: 3,
    shadowColor: '#F472B6',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  moodGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  moodEmoji: {
    fontSize: 36,
  },
  moodLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#F472B6',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  infoCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#FBCFE8',
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 100,
  },
  infoIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 6,
  },
  infoText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 20,
  },
  saveButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(253, 244, 255, 0.98)',
    borderTopWidth: 1,
    borderTopColor: '#FBCFE8',
  },
  saveButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#F472B6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  saveButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});