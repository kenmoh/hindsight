export const lightTheme = {
  bg: '#F9FAFB',
  card: '#FFFFFF',
  text: '#0F172A',
  textSecondary: '#64748B',
  primary: '#06B6D4',
  primaryDark: '#0891B2',
  border: '#E2E8F0',
  reminderBg: '#06B6D4',
  accentGreen: '#10B981',
  accentOrange: '#F59E0B',
  shadow: 'rgba(0, 0, 0, 0.1)',
};

export const darkTheme = {
  bg: '#121212',
  card: '#1E1E1E',
  text: '#F1F5F9',
  textSecondary: '#94A3B8',
  primary: '#06B6D4',
  primaryDark: '#0891B2',
  border: '#2D2D2D',
  reminderBg: '#0e7490',
  accentGreen: '#10B981',
  accentOrange: '#F59E0B',
  shadow: 'rgba(0, 0, 0, 0.4)',
};

export const getTheme = (isDark) => isDark ? darkTheme : lightTheme;