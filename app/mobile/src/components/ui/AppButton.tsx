import { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

type AppButtonVariant = 'primary' | 'secondary';

interface AppButtonProps {
  label: string;
  variant?: AppButtonVariant;
  iconName?: keyof typeof MaterialIcons.glyphMap;
  leadingIcon?: ReactNode;
  disabled?: boolean;
  loading?: boolean;
  onPress?: () => void;
}

export function AppButton({
  label,
  variant = 'primary',
  iconName,
  leadingIcon,
  disabled = false,
  loading = false,
  onPress,
}: AppButtonProps) {
  const isPrimary = variant === 'primary';
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      accessibilityRole="button"
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isPrimary ? styles.primaryButton : styles.secondaryButton,
        isDisabled && styles.buttonDisabled,
        pressed && styles.buttonPressed,
      ]}
    >
      <View style={styles.content}>
        {leadingIcon && !loading ? <View style={styles.leadingIcon}>{leadingIcon}</View> : null}
        <Text
          adjustsFontSizeToFit={!isPrimary}
          allowFontScaling={false}
          minimumFontScale={0.82}
          numberOfLines={isPrimary ? 1 : 2}
          style={[styles.label, isPrimary ? styles.primaryLabel : styles.secondaryLabel]}
        >
          {label}
        </Text>
        {loading ? (
          <ActivityIndicator color={isPrimary ? colors.primaryContrast : colors.text} size="small" />
        ) : iconName ? (
          <MaterialIcons
            color={isPrimary ? colors.primaryContrast : colors.text}
            name={iconName}
            size={20}
          />
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 999,
    minHeight: 60,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  primaryButton: {
    backgroundColor: colors.cta,
    shadowColor: '#D9A800',
    shadowOpacity: 0.28,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 6,
  },
  secondaryButton: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.surfaceStrong,
  },
  buttonPressed: {
    opacity: 0.94,
    transform: [{ scale: 0.985 }],
  },
  buttonDisabled: {
    opacity: 0.72,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minWidth: 0,
    width: '100%',
  },
  leadingIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 22,
  },
  label: {
    flexShrink: 1,
    flexGrow: 1,
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 20,
    textAlign: 'center',
  },
  primaryLabel: {
    color: colors.primaryContrast,
  },
  secondaryLabel: {
    color: colors.text,
  },
});
