import React, { useState } from 'react';
import {
  View,
  Text,
  Switch,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  useColorScheme,
  Alert,
} from 'react-native';
import { Bell, Trash2 } from 'lucide-react-native';
import { getTheme } from '@/theme/colors';
import { scheduleDailyReminder, cancelDailyReminder } from '@/utils/notifications';

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const theme = getTheme(colorScheme === 'dark');
  
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const toggleNotifications = async (value: boolean) => {
    if (value) {
      const success = await scheduleDailyReminder(20, 0);
      setNotificationsEnabled(success);
    } else {
      await cancelDailyReminder();
      setNotificationsEnabled(false);
    }
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data?',
      'This will permanently delete all your entries. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            console.log('Data would be cleared here');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Settings</Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Notifications
        </Text>
        <View style={[styles.settingRow, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={styles.settingLeft}>
            <Bell size={20} color={theme.primary} />
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, { color: theme.text }]}>
                Daily Reminder
              </Text>
              <Text style={[styles.settingDescription, { color: theme.textSecondary }]}>
                Get reminded at 8:00 PM every day
              </Text>
            </View>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={toggleNotifications}
            trackColor={{ false: theme.border, true: theme.primary }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Data
        </Text>
        <TouchableOpacity
          style={[styles.settingRow, { backgroundColor: theme.card, borderColor: theme.border }]}
          onPress={handleClearData}
        >
          <View style={styles.settingLeft}>
            <Trash2 size={20} color="#EF4444" />
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, { color: theme.text }]}>
                Clear All Data
              </Text>
              <Text style={[styles.settingDescription, { color: theme.textSecondary }]}>
                Permanently delete all entries
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={[styles.version, { color: theme.textSecondary }]}>
          The Daily Win v1.0.0
        </Text>
        <Text style={[styles.tagline, { color: theme.textSecondary }]}>
          Built with 💙 using Expo
        </Text>
      </View>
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
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 13,
  },
  footer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
  version: {
    fontSize: 13,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 12,
  },
});