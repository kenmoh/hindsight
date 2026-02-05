import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const MOODS = [
  { id: 'amazing', emoji: '🤩', label: 'Amazing' },
  { id: 'great', emoji: '😊', label: 'Great' },
  { id: 'good', emoji: '🙂', label: 'Good' },
  { id: 'okay', emoji: '😐', label: 'Okay' },
  { id: 'rough', emoji: '😕', label: 'Rough' },
];

interface MoodSelectorProps {
  selectedMood: string;
  onMoodChange: (mood: string) => void;
  theme: any;
}

export const MoodSelector: React.FC<MoodSelectorProps> = ({ 
  selectedMood, 
  onMoodChange, 
  theme 
}) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.textSecondary }]}>
        How was your day?
      </Text>
      <View style={styles.moodsRow}>
        {MOODS.map(mood => {
          const isSelected = selectedMood === mood.id;
          return (
            <TouchableOpacity
              key={mood.id}
              onPress={() => onMoodChange(mood.id)}
              style={[
                styles.moodButton,
                {
                  backgroundColor: isSelected ? theme.primary + '20' : theme.bg,
                  borderColor: isSelected ? theme.primary : theme.border,
                },
              ]}
            >
              <Text style={styles.emoji}>{mood.emoji}</Text>
              <Text
                style={[
                  styles.moodLabel,
                  { color: isSelected ? theme.primary : theme.textSecondary },
                ]}
              >
                {mood.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  moodsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  moodButton: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
  },
  emoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
});