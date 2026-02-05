import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Tag } from 'lucide-react-native';

const PRESET_TAGS = [
  { id: 'work', label: 'Work', color: '#3B82F6' },
  { id: 'personal', label: 'Personal', color: '#10B981' },
  { id: 'learning', label: 'Learning', color: '#8B5CF6' },
  { id: 'health', label: 'Health', color: '#EF4444' },
  { id: 'creativity', label: 'Creativity', color: '#F59E0B' },
  { id: 'relationships', label: 'Relationships', color: '#EC4899' },
];

interface TagSelectorProps {
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  theme: any;
}

export const TagSelector: React.FC<TagSelectorProps> = ({ 
  selectedTags, 
  onTagsChange, 
  theme 
}) => {
  const toggleTag = (tagId: string) => {
    if (selectedTags.includes(tagId)) {
      onTagsChange(selectedTags.filter(t => t !== tagId));
    } else {
      onTagsChange([...selectedTags, tagId]);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Tag size={16} color={theme.textSecondary} />
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          Add Tags (Optional)
        </Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.tagsRow}>
          {PRESET_TAGS.map(tag => {
            const isSelected = selectedTags.includes(tag.id);
            return (
              <TouchableOpacity
                key={tag.id}
                onPress={() => toggleTag(tag.id)}
                style={[
                  styles.tag,
                  {
                    backgroundColor: isSelected ? tag.color : theme.bg,
                    borderColor: tag.color,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.tagText,
                    { color: isSelected ? '#FFFFFF' : tag.color },
                  ]}
                >
                  {tag.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    marginLeft: 6,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600',
  },
});