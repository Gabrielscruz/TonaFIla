import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

import { AppButton } from '@/components/ui/AppButton';
import { AppTextField } from '@/components/ui/AppTextField';
import { resetPassword } from '@/features/auth/api/resetPassword';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function ResetPasswordScreen() {
  const router = useRouter();
  const { email, code } = useLocalSearchParams<{ email: string; code: string }>();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleResetPassword() {
    if (!newPassword || !confirmPassword) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert('Atenção', 'A nova senha deve ter no mínimo 6 caracteres.');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Atenção', 'As senhas não conferem.');
      return;
    }

    setIsLoading(true);
    try {
      await resetPassword({ email: email!, code: code!, newPassword });
      Alert.alert(
        'Senha Redefinida',
        'Sua senha foi alterada com sucesso! Faça login com a nova senha.',
        [{ text: 'Ir para Login', onPress: () => router.replace('/') }],
      );
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Falha ao redefinir senha.';
      Alert.alert('Erro', msg);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <LinearGradient colors={[colors.background, '#F2F4F6', colors.background]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboard}
        >
          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <View style={styles.formCard}>
              <View style={styles.iconWrapper}>
                <View style={styles.iconCircle}>
                  <MaterialIcons name="lock-reset" size={48} color={colors.accentStrong} />
                </View>
              </View>

              <View style={styles.formContent}>
                <Text style={styles.formTitle}>Redefinir Senha</Text>
                <Text style={styles.formDescription}>
                  Crie uma nova senha para sua conta.
                </Text>

                <View style={styles.fields}>
                  <AppTextField
                    isPassword
                    label="Nova Senha"
                    placeholder="Mínimo 6 caracteres"
                    value={newPassword}
                    onChangeText={setNewPassword}
                  />

                  <AppTextField
                    isPassword
                    label="Confirmar Nova Senha"
                    placeholder="Repita a nova senha"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                  />
                </View>

                <View style={styles.actions}>
                  <AppButton
                    label="Redefinir Senha"
                    onPress={handleResetPassword}
                    loading={isLoading}
                  />
                </View>
              </View>
            </View>

            <View style={styles.footerWrapper}>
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
  container: { flex: 1 },
  safeArea: { flex: 1 },
  keyboard: { flex: 1 },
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
  iconWrapper: { alignItems: 'center' },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#E8FAF0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  formContent: { gap: spacing.lg },
  formTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.heading,
    textAlign: 'center',
  },
  formDescription: {
    fontSize: 14,
    color: colors.textSoft,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: spacing.xs,
  },
  fields: { gap: spacing.md },
  actions: { gap: spacing.md, marginTop: spacing.sm },
  footerWrapper: {
    alignItems: 'center',
    paddingBottom: spacing.sm,
    paddingTop: spacing.lg,
  },
  copy: {
    color: colors.outlineSoft,
    fontSize: 10,
    fontWeight: '700',
    lineHeight: 14,
    letterSpacing: 2,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});
