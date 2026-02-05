import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { initDatabase, getAllEntries } from '@/database/db';

// Prevent auto-hiding splash screen
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    // Add custom fonts here if needed
  });

  useEffect(() => {
    // Initialize database
    const setupDatabase = async () => {
      try {
        await initDatabase();
        console.log('✅ Database initialized');
        
        // Optional: Test query
        const entries = await getAllEntries();
        console.log(`📊 Found ${entries.length} entries in database`);
      } catch (error) {
        console.error('❌ Database initialization failed:', error);
      }
    };
    
    setupDatabase();
  }, []);

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}