import * as SQLite from 'expo-sqlite';


const db = SQLite.openDatabaseSync('dailywin.db');

export const initDatabase = async () => {
  try {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS entries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        win TEXT NOT NULL,
        experience TEXT NOT NULL,
        lesson TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

export const addEntry = async (win: string, experience: string, lesson: string) => {
  try {
    const date = new Date().toISOString();
    const result = await db.runAsync(
      'INSERT INTO entries (date, win, experience, lesson) VALUES (?, ?, ?, ?)',
      [date, win, experience, lesson]
    );
    return result.lastInsertRowId;
  } catch (error) {
    console.error('Error adding entry:', error);
    throw error;
  }
};

export const getAllEntries = async () => {
  try {
    const result = await db.getAllAsync('SELECT * FROM entries ORDER BY date DESC');
    return result;
  } catch (error) {
    console.error('Error getting entries:', error);
    return [];
  }
};

export const getLastEntry = async () => {
  try {
    const result = await db.getFirstAsync('SELECT * FROM entries ORDER BY date DESC LIMIT 1');
    return result || null;
  } catch (error) {
    console.error('Error getting last entry:', error);
    return null;
  }
};

export const calculateStreak = async () => {
  try {
    const dates = await db.getAllAsync('SELECT DATE(date) as entry_date FROM entries ORDER BY date DESC');
    
    let streak = 0;
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < dates.length; i++) {
      const entryDate = new Date(dates[i].entry_date);
      entryDate.setHours(0, 0, 0, 0);
      
      const diffDays = Math.floor((currentDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diffDays === streak) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  } catch (error) {
    console.error('Error calculating streak:', error);
    return 0;
  }
};

export const deleteEntry = async (id: number) => {
  try {
    return await db.runAsync('DELETE FROM entries WHERE id = ?', [id]);
  } catch (error) {
    console.error('Error deleting entry:', error);
    throw error;
  }
};