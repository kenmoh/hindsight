
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Trophy, TrendingUp, Calendar, Award, Download, Share2 } from 'lucide-react-native';
import { useEntries } from '@/hooks/use-entries';
import { WeeklyReview } from '@/components/WeeklyReview';
import { getTheme } from '@/theme/colors';
import { exportToJSON, exportToText } from '@/utils/exportData';

export default function AnalyticsScreen() {
  const colorScheme = useColorScheme();
  const theme = getTheme(colorScheme === 'dark');
  const { entries, streak } = useEntries();

  const totalEntries = entries?.length || 0;
  const thisMonth = entries?.filter(
    (e) => new Date(e.date).getMonth() === new Date().getMonth()
  ).length || 0;

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        <Icon size={24} color={color} />
      </View>
      <Text style={[styles.statValue, { color: theme.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: theme.textSecondary }]}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Analytics</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Track your progress
          </Text>
        </View>

        <View style={styles.statsGrid}>
          <StatCard
            icon={Trophy}
            label="Total Wins"
            value={totalEntries}
            color={theme.accentOrange}
          />
          <StatCard
            icon={TrendingUp}
            label="Current Streak"
            value={`${streak} days`}
            color={theme.primary}
          />
          <StatCard
            icon={Calendar}
            label="This Month"
            value={thisMonth}
            color={theme.accentGreen}
          />
          <StatCard
            icon={Award}
            label="Consistency"
            value={`${totalEntries > 0 ? Math.round((streak / totalEntries) * 100) : 0}%`}
            color="#8B5CF6"
          />
        </View>

        {/* Weekly Review */}
        <WeeklyReview entries={entries} theme={theme} />

        {/* Export Section */}
        <View style={styles.exportSection}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Export Your Data
          </Text>
          <View style={styles.exportButtons}>
            <TouchableOpacity
              onPress={() => exportToJSON(entries)}
              style={[styles.exportButton, { backgroundColor: theme.card, borderColor: theme.border }]}
            >
              <Download size={20} color={theme.primary} />
              <Text style={[styles.exportButtonText, { color: theme.text }]}>
                Export JSON
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={() => exportToText(entries)}
              style={[styles.exportButton, { backgroundColor: theme.card, borderColor: theme.border }]}
            >
              <Share2 size={20} color={theme.primary} />
              <Text style={[styles.exportButtonText, { color: theme.text }]}>
                Export Text
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 16,
  },
  statCard: {
    width: '47%',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  lessonCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  lessonText: {
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 22,
  },
    exportSection: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  exportButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  exportButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  exportButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
});