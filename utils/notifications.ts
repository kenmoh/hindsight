import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const requestNotificationPermissions = async () => {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  
  return finalStatus === 'granted';
};

export const scheduleDailyReminder = async (hour: number = 20, minute: number = 0) => {
  const hasPermission = await requestNotificationPermissions();
  if (!hasPermission) {
    console.log('❌ Notification permissions denied');
    return false;
  }

  await Notifications.cancelAllScheduledNotificationsAsync();

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Time for Today's Win! 🏆",
      body: "Take a moment to reflect on your day and log your progress.",
      data: { type: 'daily_reminder' },
    },
    trigger: {
      hour,
      minute,
      repeats: true,
    },
  });
  
  console.log(`✅ Daily reminder set for ${hour}:${minute.toString().padStart(2, '0')}`);
  return true;
};

export const cancelDailyReminder = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync();
  console.log('❌ Daily reminder cancelled');
};