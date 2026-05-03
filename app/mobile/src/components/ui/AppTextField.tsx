import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

interface AppTextFieldProps extends TextInputProps {
  label: string;
  isPassword?: boolean;
}

export function AppTextField({
  label,
  isPassword = false,
  secureTextEntry,
  style,
  ...props
}: AppTextFieldProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const shouldMaskText = isPassword && !isPasswordVisible;

  return (
    <View style={styles.wrapper}>
      <Text allowFontScaling={false} style={styles.label}>
        {label}
      </Text>
      <View style={styles.inputShell}>
        <TextInput
          allowFontScaling={false}
          placeholderTextColor={colors.outlineSoft}
          secureTextEntry={isPassword ? shouldMaskText : secureTextEntry}
          style={[styles.input, style]}
          textAlignVertical="center"
          {...props}
        />
        {isPassword ? (
          <Pressable
            accessibilityLabel={isPasswordVisible ? 'Ocultar senha' : 'Mostrar senha'}
            onPress={() => setIsPasswordVisible((current) => !current)}
            style={({ pressed }) => [styles.iconButton, pressed && styles.iconButtonPressed]}
          >
            <MaterialIcons
              color={colors.textMuted}
              name={isPasswordVisible ? 'visibility-off' : 'visibility'}
              size={22}
            />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    gap: spacing.xs,
  },
  label: {
    color: colors.label,
    fontSize: 11,
    fontWeight: '800',
    lineHeight: 14,
    letterSpacing: 1.2,
    marginLeft: 4,
    paddingRight: spacing.md,
    width: '100%',
    textTransform: 'uppercase',
  },
  inputShell: {
    position: 'relative',
    justifyContent: 'center',
    width: '100%',
  },
  input: {
    backgroundColor: colors.surfaceStrong,
    borderRadius: 20,
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
    minHeight: 58,
    paddingHorizontal: spacing.lg,
    paddingRight: 58,
    width: '100%',
  },
  iconButton: {
    position: 'absolute',
    right: spacing.md,
    padding: 4,
  },
  iconButtonPressed: {
    opacity: 0.7,
  },
});
