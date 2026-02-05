import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Calendar } from 'lucide-react-native';
import { Entry } from '@/hooks/useEntries';

interface WeeklyReviewProps {
  entries: Entry[];
  theme: any;
}

export const WeeklyReview: React.FC<WeeklyReviewProps> = ({ entries, theme }) => {
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  
  const weekEntries = entries.filter(
    e => new Date(e.date) >= weekAgo && new Date(e.date) <= now
  );
  
  const topLessons = weekEntries.slice(0, 3);
  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Calendar size={24} color={theme.primary} />
        <Text style={[styles.title, { color: theme.text }]}>
          This Week's Highlights
        </Text>
      </View>
      
      <View style={[styles.statRow, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.stat}>
          <Text style={[styles.statValue, { color: theme.primary }]}>
            {weekEntries.length}
          </Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
            Wins Logged
          </Text>
        </View>
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        <View style={styles.stat}>
          <Text style={[styles.statValue, { color: theme.accentGreen }]}>
            {Math.round((weekEntries.length / 7) * 100)}%
          </Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
            Consistency
          </Text>
        </View>
      </View>
      
      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        Key Lessons This Week
      </Text>
      {topLessons.map((entry, index) => (
        <View
          key={entry.id}
          style={[styles.lessonCard, { backgroundColor: theme.card, borderColor: theme.border }]}
        >
          <View style={[styles.lessonNumber, { backgroundColor: theme.primary + '20' }]}>
            <Text style={[styles.lessonNumberText, { color: theme.primary }]}>
              {index + 1}
            </Text>
          </View>
          <Text style={[styles.lessonText, { color: theme.textSecondary }]}>
            {entry.lesson}
          </Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  statRow: {
    flexDirection: 'row',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 24,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  divider: {
    width: 1,
    marginHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  lessonCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    gap: 12,
  },
  lessonNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  lessonText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
});