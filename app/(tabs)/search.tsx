import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  useColorScheme,
} from 'react-native';
import { Search, X } from 'lucide-react-native';
import { useEntries } from '@/hooks/use-entries';
import { HistoryCard } from '@/components/HistoryCard';
import { getTheme } from '@/theme/colors';
import { formatDate } from '@/utils/date-helper';

export default function SearchScreen() {
  const colorScheme = useColorScheme();
  const theme = getTheme(colorScheme === 'dark');
  const { entries } = useEntries();
  
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEntries = entries.filter(entry => {
    const query = searchQuery.toLowerCase();
    return (
      entry.win.toLowerCase().includes(query) ||
      entry.experience.toLowerCase().includes(query) ||
      entry.lesson.toLowerCase().includes(query)
    );
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Search</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Find your wins & lessons
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Search size={20} color={theme.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search your journey..."
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X size={20} color={theme.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView style={styles.results}>
        <Text style={[styles.resultsCount, { color: theme.textSecondary }]}>
          {filteredEntries.length} {filteredEntries.length === 1 ? 'result' : 'results'}
        </Text>
        
        {filteredEntries.map(entry => (
          <HistoryCard
            key={entry.id}
            entry={entry}
            theme={theme}
            formatDate={formatDate}
          />
        ))}
        
        {filteredEntries.length === 0 && (
          <View style={styles.emptyState}>
            <Search size={48} color={theme.textSecondary} />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No entries found
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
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
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  results: {
    flex: 1,
    paddingHorizontal: 20,
  },
  resultsCount: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 12,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 16,
  },
});