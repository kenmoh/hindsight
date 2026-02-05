import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Calendar, Trophy, TrendingUp, BookOpen } from 'lucide-react-native';
import { Entry } from '@/hooks/useEntries';

interface HistoryCardProps {
  entry: Entry;
  theme: any;
  formatDate: (date: string) => string;
}

export const HistoryCard: React.FC<HistoryCardProps> = ({ 
  entry, 
  theme, 
  formatDate 
}) => {
  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <View style={styles.cardHeader}>
        <View style={styles.dateContainer}>
          <Calendar size={16} color={theme.textSecondary} />
          <Text style={[styles.dateText, { color: theme.textSecondary }]}>
            {formatDate(entry.date)}
          </Text>
        </View>
        <View style={[styles.badge, { backgroundColor: theme.accentGreen + '20' }]}>
          <Text style={[styles.badgeText, { color: theme.accentGreen }]}>LOGGED</Text>
        </View>
      </View>
      
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Trophy size={16} color={theme.primary} />
          <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>WIN</Text>
        </View>
        <Text style={[styles.sectionContent, { color: theme.text }]}>{entry.win}</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <TrendingUp size={16} color={theme.primary} />
          <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>EXPERIENCE</Text>
        </View>
        <Text style={[styles.sectionSecondaryContent, { color: theme.textSecondary }]}>
          {entry.experience}
        </Text>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <BookOpen size={16} color={theme.primary} />
          <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>LESSON</Text>
        </View>
        <Text style={[styles.sectionSecondaryContent, { color: theme.textSecondary, fontStyle: 'italic' }]}>
          {entry.lesson}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 13,
    marginLeft: 6,
    fontWeight: '500',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  section: {
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionContent: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
  },
  sectionSecondaryContent: {
    fontSize: 14,
    lineHeight: 22,
  },
});