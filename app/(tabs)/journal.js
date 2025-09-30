import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function Journal() {
  const [entry, setEntry] = useState('');
  const [title, setTitle] = useState('');
  const [entries, setEntries] = useState([]);
  const [expandedEntry, setExpandedEntry] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // CREATE
  const handleSave = () => {
    if (entry.trim()) {
      const newEntry = {
        id: Date.now(),
        title: title.trim() || 'Untitled Entry',
        text: entry,
        date: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        time: new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }),
      };
      setEntries([newEntry, ...entries]);
      setEntry('');
      setTitle('');
    }
  };

  // UPDATE
  const handleEdit = (item) => {
    setEditingId(item.id);
    setTitle(item.title === 'Untitled Entry' ? '' : item.title);
    setEntry(item.text);
    // Scroll to top would be ideal here
  };

  const handleUpdate = () => {
    if (entry.trim() && editingId) {
      const updatedEntries = entries.map((item) =>
        item.id === editingId
          ? {
              ...item,
              title: title.trim() || 'Untitled Entry',
              text: entry,
              date: new Date().toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              }),
              time: new Date().toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true,
              }),
            }
          : item
      );
      setEntries(updatedEntries);
      setEntry('');
      setTitle('');
      setEditingId(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEntry('');
    setTitle('');
  };

  // DELETE
  const handleDelete = (id) => {
    Alert.alert(
      'Delete Entry',
      'Are you sure you want to delete this entry? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setEntries(entries.filter((item) => item.id !== id));
            if (editingId === id) {
              handleCancelEdit();
            }
          },
        },
      ]
    );
  };

  const toggleExpand = (id) => {
    setExpandedEntry(expandedEntry === id ? null : id);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <LinearGradient
              colors={['#F472B6', '#A855F7']}
              style={styles.iconGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.iconText}>📖</Text>
            </LinearGradient>
            <View>
              <Text style={styles.title}>My Journal</Text>
              <Text style={styles.subtitle}>Write down your thoughts here ✍️</Text>
            </View>
          </View>
          <Text style={styles.date}>{today}</Text>
        </View>

        {/* Writing Area */}
        <View style={styles.card}>
          {editingId && (
            <View style={styles.editingBanner}>
              <Text style={styles.editingText}>✏️ Editing Entry</Text>
              <TouchableOpacity onPress={handleCancelEdit}>
                <Text style={styles.cancelEditText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          )}

          <Text style={styles.label}>Entry Title (Optional)</Text>
          <TextInput
            style={styles.titleInput}
            value={title}
            onChangeText={setTitle}
            placeholder="Give your entry a title..."
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Your Thoughts</Text>
          <TextInput
            style={styles.textArea}
            value={entry}
            onChangeText={setEntry}
            placeholder="Dear journal, today I..."
            placeholderTextColor="#999"
            multiline
            textAlignVertical="top"
          />

          <View style={styles.footer}>
            <Text style={styles.counter}>
              {entry.length} characters • {entry.split(' ').filter((w) => w).length} words
            </Text>
            <TouchableOpacity
              style={[styles.saveButton, !entry.trim() && styles.saveButtonDisabled]}
              onPress={editingId ? handleUpdate : handleSave}
              disabled={!entry.trim()}
            >
              <LinearGradient
                colors={!entry.trim() ? ['#D1D5DB', '#D1D5DB'] : ['#F472B6', '#A855F7']}
                style={styles.saveGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.saveText}>
                  {editingId ? 'Update Entry' : 'Save Entry'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Previous Entries */}
        {entries.length > 0 && (
          <View style={styles.entriesSection}>
            <Text style={styles.entriesTitle}>⏰ Previous Entries</Text>
            {entries.map((item) => {
              const isExpanded = expandedEntry === item.id;
              const preview = item.text.slice(0, 150);
              const needsExpand = item.text.length > 150;
              const isBeingEdited = editingId === item.id;

              return (
                <View
                  key={item.id}
                  style={[styles.entryCard, isBeingEdited && styles.entryCardEditing]}
                >
                  <View style={styles.entryHeader}>
                    <Text style={styles.entryTitle}>{item.title}</Text>
                    <View style={styles.dateBadge}>
                      <Text style={styles.dateText}>{item.date}</Text>
                      <Text style={styles.timeText}>{item.time}</Text>
                    </View>
                  </View>

                  <Text style={styles.entryText}>
                    {isExpanded || !needsExpand ? item.text : `${preview}...`}
                  </Text>

                  {needsExpand && (
                    <TouchableOpacity onPress={() => toggleExpand(item.id)}>
                      <Text style={styles.readMore}>
                        {isExpanded ? '▲ Show less' : '▼ Read more'}
                      </Text>
                    </TouchableOpacity>
                  )}

                  {/* Action Buttons */}
                  <View style={styles.actionButtons}>
                    <TouchableOpacity
                      style={styles.editButton}
                      onPress={() => handleEdit(item)}
                      disabled={editingId !== null}
                    >
                      <Text style={styles.editButtonText}>✏️ Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => handleDelete(item.id)}
                    >
                      <Text style={styles.deleteButtonText}>🗑️ Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* Empty State */}
        {entries.length === 0 && (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
              <LinearGradient
                colors={['#F472B6', '#A855F7']}
                style={styles.emptyIcon}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.emptyIconText}>📖</Text>
              </LinearGradient>
            </View>
            <Text style={styles.emptyTitle}>Your journal is waiting for your first entry</Text>
            <Text style={styles.emptySubtitle}>
              Start writing to capture your thoughts and memories
            </Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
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
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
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
  title: {
    fontSize: 32,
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
    marginTop: 4,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FBCFE8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  editingBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  editingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#92400E',
  },
  cancelEditText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#DC2626',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  titleInput: {
    backgroundColor: '#FDF2F8',
    borderWidth: 2,
    borderColor: '#FBCFE8',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1F2937',
    marginBottom: 16,
  },
  textArea: {
    backgroundColor: '#FDF2F8',
    borderWidth: 2,
    borderColor: '#FBCFE8',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1F2937',
    height: 200,
    marginBottom: 16,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  counter: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  saveButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  saveButtonDisabled: {
    opacity: 0.4,
  },
  saveGradient: {
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
  entriesSection: {
    marginBottom: 20,
  },
  entriesTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  entryCard: {
    backgroundColor: 'rgba(238, 220, 220, 0.9)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#FBCFE8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  entryCardEditing: {
    borderColor: '#FCD34D',
    borderWidth: 2,
    backgroundColor: '#FFFBEB',
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  entryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    flex: 1,
    marginRight: 12,
  },
  dateBadge: {
    backgroundColor: '#FDF2F8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  dateText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#EC4899',
  },
  timeText: {
    fontSize: 10,
    color: '#A855F7',
    marginTop: 2,
  },
  entryText: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  readMore: {
    fontSize: 13,
    color: '#EC4899',
    fontWeight: '600',
    marginTop: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    gap: 12,
  },
  editButton: {
    flex: 1,
    backgroundColor: '#DBEAFE',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E40AF',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#FEE2E2',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#DC2626',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 20,
    marginTop: 5,    
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#FBCFE8',
  },
  emptyIconContainer: {
    marginBottom: 16,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIconText: {
    fontSize: 40,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#b0bacaff',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});