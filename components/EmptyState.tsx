import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Sparkles } from 'lucide-react-native';

interface EmptyStateProps {
  theme: any;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ theme }) => {
  return (
    <View style={styles.container}>
      <Sparkles size={48} color={theme.textSecondary} />
      <Text style={[styles.text, { color: theme.textSecondary }]}>
        Start your journey by{'\n'}recording your first win!
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  text: {
    fontSize: 16,
    marginTop: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});