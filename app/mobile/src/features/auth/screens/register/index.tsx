import { LinearGradient } from 'expo-linear-gradient';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { AuthHeader } from '@/features/auth/screens/login/components/AuthHeader';
import { RegisterForm } from './components/RegisterForm';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function RegisterScreen() {
  const router = useRouter();

  return (
    <LinearGradient colors={[colors.background, '#F2F4F6', colors.background]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboard}
        >
          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <View style={styles.formCard}>
              <AuthHeader />
              <RegisterForm />
            </View>
            <View style={styles.footerWrapper}>
              <Text allowFontScaling={false} style={styles.prompt}>
                Já tem uma conta?{' '}
                <Text style={styles.link} onPress={() => router.push('/')}>
                  Faça login
                </Text>
              </Text>
              <Text allowFontScaling={false} style={styles.copy}>
                © 2024 Tô na Fila • Todos os direitos reservados
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  keyboard: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  formCard: {
    backgroundColor: colors.background,
    flex: 1,
    gap: spacing.xl,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  footerWrapper: {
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
