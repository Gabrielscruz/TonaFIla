import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

interface SectionDividerProps {
  label: string;
}

export function SectionDivider({ label }: SectionDividerProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.line} />
      <Text allowFontScaling={false} style={styles.label}>
        {label}
      </Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
  },
  line: {
    backgroundColor: colors.surfaceStrong,
    flex: 1,
    height: 1,
  },
  label: {
    color: colors.label,
    fontSize: 11,
    fontWeight: '800',
    lineHeight: 14,
    letterSpacing: 1.2,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});
