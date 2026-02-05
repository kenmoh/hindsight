import { useState, useEffect } from 'react';
import { getAllEntries, getLastEntry, calculateStreak, addEntry } from '@/database/db';

export interface Entry {
  id: number;
  date: string;
  win: string;
  experience: string;
  lesson: string;
  created_at: string;
}

export const useEntries = () => {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [lastEntry, setLastEntry] = useState<Entry | null>(null);
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const allEntries = await getAllEntries();
      const last = await getLastEntry();
      const currentStreak = await calculateStreak();
      
      // Ensure allEntries is always an array
      setEntries(Array.isArray(allEntries) ? allEntries : []);
      setLastEntry(last as Entry | null);
      setStreak(currentStreak || 0);
      
      console.log('📊 Loaded data:', {
        entriesCount: allEntries?.length || 0,
        hasLastEntry: !!last,
        streak: currentStreak,
      });
    } catch (error) {
      console.error('Error loading data:', error);
      setEntries([]);
      setLastEntry(null);
      setStreak(0);
    } finally {
      setLoading(false);
    }
  };

  const saveEntry = async (win: string, experience: string, lesson: string) => {
    try {
      await addEntry(win, experience, lesson);
      await loadData();
      console.log('✅ Entry saved successfully');
    } catch (error) {
      console.error('Error saving entry:', error);
      throw error;
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return {
    entries,
    lastEntry,
    streak,
    loading,
    refresh: loadData,
    saveEntry,
  };
};