import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { colors } from '@/theme/colors';
import { categories } from '../data/mockServices';

interface CategoryChipsProps {
  onSelect?: (categoryId: string) => void;
}

export function CategoryChips({ onSelect }: CategoryChipsProps) {
  const [selected, setSelected] = useState('all');

  function handlePress(id: string) {
    setSelected(id);
    onSelect?.(id);
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
      style={styles.scrollView}
    >
      {categories.map((cat) => {
        const isActive = cat.id === selected;
        return (
          <Pressable
            key={cat.id}
            style={[styles.chip, isActive ? styles.chipActive : styles.chipInactive]}
            onPress={() => handlePress(cat.id)}
          >
            <MaterialIcons
              name={cat.icon as keyof typeof MaterialIcons.glyphMap}
              size={18}
              color={isActive ? colors.primaryContrast : colors.textMuted}
            />
            <Text style={[styles.chipLabel, isActive ? styles.labelActive : styles.labelInactive]}>
              {cat.label}{'\u00A0'}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flexGrow: 0,
  },
  container: {
    gap: 10,
    paddingHorizontal: 24,
    paddingVertical: 4,
  },
  chip: {
    alignItems: 'center',
    borderRadius: 999,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 28,
    paddingVertical: 12,
    alignSelf: 'flex-start',
  },
  chipActive: {
    backgroundColor: colors.cta,
    shadowColor: '#D9A800',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  chipInactive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.surfaceStrong,
  },
  chipLabel: {
    fontSize: 10,
    fontWeight: '700',
    minWidth: 'auto',
    letterSpacing: 0,
    includeFontPadding: false,
    paddingRight: 6,
    paddingLeft: 2,
    overflow: 'visible',
    flexShrink: 0,
  },
  labelActive: {
    color: colors.primaryContrast,
  },
  labelInactive: {
    color: colors.textMuted,
  },
});
