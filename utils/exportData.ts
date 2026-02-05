import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Entry } from '@/hooks/useEntries';

export const exportToJSON = async (entries: Entry[]) => {
  try {
    const jsonData = JSON.stringify(entries, null, 2);
    const fileName = `daily-win-export-${new Date().toISOString().split('T')[0]}.json`;
    const fileUri = FileSystem.documentDirectory + fileName;
    
    await FileSystem.writeAsStringAsync(fileUri, jsonData);
    
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(fileUri);
      console.log('✅ Exported to JSON');
    } else {
      console.log('❌ Sharing not available');
    }
  } catch (error) {
    console.error('Export failed:', error);
  }
};

export const exportToText = async (entries: Entry[]) => {
  try {
    let textData = '📔 THE DAILY WIN - MY JOURNEY\n';
    textData += '================================\n\n';
    
    entries.forEach((entry, index) => {
      const date = new Date(entry.date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
      
      textData += `Entry #${index + 1} - ${date}\n`;
      textData += '-----------------------------------\n';
      textData += `🏆 WIN: ${entry.win}\n\n`;
      textData += `📈 EXPERIENCE: ${entry.experience}\n\n`;
      textData += `💡 LESSON: ${entry.lesson}\n\n`;
      
      if (entry.tags) {
        const tags = JSON.parse(entry.tags);
        if (tags.length > 0) {
          textData += `🏷️ TAGS: ${tags.join(', ')}\n\n`;
        }
      }
      
      if (entry.mood) {
        textData += `😊 MOOD: ${entry.mood}\n\n`;
      }
      
      textData += '================================\n\n';
    });
    
    const fileName = `daily-win-export-${new Date().toISOString().split('T')[0]}.txt`;
    const fileUri = FileSystem.documentDirectory + fileName;
    
    await FileSystem.writeAsStringAsync(fileUri, textData);
    
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(fileUri);
      console.log('✅ Exported to Text');
    }
  } catch (error) {
    console.error('Export failed:', error);
  }
};