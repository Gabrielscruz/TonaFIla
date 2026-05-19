import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

import { AuthHeader } from '@/features/auth/screens/login/components/AuthHeader';
import { AppButton } from '@/components/ui/AppButton';
import { AppTextField } from '@/components/ui/AppTextField';
import { forgotPassword } from '@/features/auth/api/forgotPassword';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSendCode() {
    if (!email) {
      Alert.alert('Atenção', 'Por favor, informe seu e-mail para recuperar a senha.');
      return;
    }

    setIsLoading(true);
    try {
      await forgotPassword({ email });
      Alert.alert(
        'Código Enviado',
        'Se este e-mail estiver cadastrado, você receberá um código de recuperação. Verifique sua caixa de entrada.',
        [{ text: 'OK', onPress: () => router.push({ pathname: '/verify-code', params: { email } }) }],
      );
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Erro ao enviar código.';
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
              <AuthHeader />

              <View style={styles.formContent}>
                <Text style={styles.formTitle}>Recuperar Senha</Text>
                <Text style={styles.formDescription}>
                  Informe o e-mail associado à sua conta. Enviaremos um código de 6 dígitos para redefinir sua senha.
                </Text>

                <View style={styles.fields}>
                  <AppTextField
                    autoCapitalize="none"
                    keyboardType="email-address"
                    label="E-mail"
                    placeholder="ex: seuemail@exemplo.com"
                    value={email}
                    onChangeText={setEmail}
                  />
                </View>

                <View style={styles.actions}>
                  <AppButton
                    label="Enviar código"
                    onPress={handleSendCode}
                    loading={isLoading}
                  />
                  <AppButton
                    label="Voltar para login"
                    onPress={() => router.back()}
                    variant="secondary"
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
