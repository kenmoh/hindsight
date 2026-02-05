import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  useColorScheme,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { ChevronRight, Sparkles } from 'lucide-react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import { useEntries } from '@/hooks/use-entries';
import { HindsightCard } from '@/components/HindsightCard';
import { EntryModal } from '@/components/EntryModal';
import { HistoryCard } from '@/components/HistoryCard';
import { EmptyState } from '@/components/EmptyState';
import { getTheme } from '@/theme/colors';
import { formatDate } from '@/utils/date-helper';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const theme = getTheme(colorScheme === 'dark');
  
  const { entries, lastEntry, streak, loading, refresh, saveEntry } = useEntries();
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  };

  const handleSaveEntry = async (win: string, experience: string, lesson: string) => {
    try {
      await saveEntry(win, experience, lesson);
      setModalVisible(false);
    } catch (error) {
      console.error('Error saving entry:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <View>
            <Text style={[styles.title, { color: theme.text }]}>The Daily Win</Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              Your growth journey
            </Text>
          </View>
          <View
            style={[
              styles.streakBadge,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.streakText, { color: theme.text }]}>
              🔥 {streak}
            </Text>
          </View>
        </View>

        {/* Hindsight Reminder */}
        {lastEntry && <HindsightCard lesson={lastEntry.lesson} theme={theme} />}

        {/* Add Entry Button */}
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={[styles.addButton, { backgroundColor: theme.primary }]}
          activeOpacity={0.8}
        >
          <Text style={styles.addButtonText}>Record Today's Win</Text>
          <ChevronRight size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* History Feed */}
      <ScrollView
        style={styles.historyContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
          />
        }
      >
        <Text style={[styles.historyTitle, { color: theme.text }]}>
          Your Journey
        </Text>
        
        {entries.length > 0 ? (
          entries.map((entry) => (
            <HistoryCard
              key={entry.id}
              entry={entry}
              theme={theme}
              formatDate={formatDate}
            />
          ))
        ) : (
          <EmptyState theme={theme} />
        )}
        
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Entry Modal */}
      <EntryModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveEntry}
        theme={theme}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  streakBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  streakText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  addButton: {
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  addButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  historyContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  historyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  bottomSpacing: {
    height: 40,
  },
});