import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Sparkles } from 'lucide-react-native';

interface HindsightCardProps {
  lesson: string;
  theme: any;
}

export const HindsightCard: React.FC<HindsightCardProps> = ({ lesson, theme }) => {
  return (
    <View style={[styles.container, { backgroundColor: theme.reminderBg }]}>
      <View style={styles.header}>
        <Sparkles size={18} color="#FFFFFF" />
        <Text style={styles.headerText}>Hindsight from last time</Text>
      </View>
      <Text style={styles.lessonText}>"{lesson}"</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  lessonText: {
    fontSize: 15,
    color: '#FFFFFF',
    lineHeight: 22,
    opacity: 0.95,
  },
});