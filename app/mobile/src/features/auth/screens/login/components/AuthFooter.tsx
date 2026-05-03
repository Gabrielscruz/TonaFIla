import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export function AuthFooter() {
  const router = useRouter();

  return (
    <View style={styles.wrapper}>
      <Text allowFontScaling={false} style={styles.prompt}>
        Ainda não tem conta?{' '}
        <Text style={styles.link} onPress={() => router.push('/register')}>
          Crie sua conta grátis
        </Text>
      </Text>
      <Text allowFontScaling={false} style={styles.copy}>
        © 2024 Tô na Fila • Todos os direitos reservados
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: spacing.lg,
    paddingBottom: spacing.sm,
    paddingTop: spacing.sm,
  },
  prompt: {
    color: colors.textSoft,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 21,
    paddingHorizontal: spacing.md,
    textAlign: 'center',
  },
  link: {
    color: colors.link,
    fontWeight: '800',
  },
  copy: {
    color: colors.outlineSoft,
    fontSize: 10,
    fontWeight: '700',
    lineHeight: 14,
    letterSpacing: 2,
    paddingHorizontal: spacing.md,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});
