import { useState, useRef } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

import { AppButton } from '@/components/ui/AppButton';
import { verifyCode } from '@/features/auth/api/verifyCode';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

const CODE_LENGTH = 6;

export default function VerifyCodeScreen() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email: string }>();
  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(''));
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  function handleDigitChange(index: number, value: string) {
    if (value.length > 1) {
      // Handle paste
      const pasted = value.replace(/\D/g, '').slice(0, CODE_LENGTH);
      const newDigits = [...digits];
      for (let i = 0; i < pasted.length; i++) {
        newDigits[i] = pasted[i];
      }
      setDigits(newDigits);
      const nextIndex = Math.min(pasted.length, CODE_LENGTH - 1);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    const sanitized = value.replace(/\D/g, '');
    const newDigits = [...digits];
    newDigits[index] = sanitized;
    setDigits(newDigits);

    if (sanitized && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyPress(index: number, key: string) {
    if (key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  async function handleVerify() {
    const code = digits.join('');
    if (code.length !== CODE_LENGTH) {
      Alert.alert('Atenção', 'Por favor, preencha todos os 6 dígitos do código.');
      return;
    }

    setIsLoading(true);
    try {
      await verifyCode({ email: email!, code });
      router.push({ pathname: '/reset-password', params: { email, code } });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Código inválido ou expirado.';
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
                  <MaterialIcons name="mark-email-read" size={48} color={colors.accentStrong} />
                </View>
              </View>

              <View style={styles.formContent}>
                <Text style={styles.formTitle}>Verificação de Código</Text>
                <Text style={styles.formDescription}>
                  Enviamos um código de 6 dígitos para{'\n'}
                  <Text style={styles.emailHighlight}>{email}</Text>
                </Text>

                <View style={styles.codeRow}>
                  {digits.map((digit, index) => (
                    <TextInput
                      key={index}
                      ref={(ref) => { inputRefs.current[index] = ref; }}
                      style={[styles.codeInput, digit ? styles.codeInputFilled : null]}
                      value={digit}
                      onChangeText={(value) => handleDigitChange(index, value)}
                      onKeyPress={({ nativeEvent }) => handleKeyPress(index, nativeEvent.key)}
                      keyboardType="number-pad"
                      maxLength={index === 0 ? CODE_LENGTH : 1}
                      selectTextOnFocus
                      textContentType="oneTimeCode"
                    />
                  ))}
                </View>

                <View style={styles.actions}>
                  <AppButton
                    label="Verificar código"
                    onPress={handleVerify}
                    loading={isLoading}
                  />
                  <AppButton
                    label="Voltar"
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
  emailHighlight: {
    fontWeight: '700',
    color: colors.heading,
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginVertical: spacing.md,
  },
  codeInput: {
    width: 46,
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.surfaceStrong,
    backgroundColor: colors.surface,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '800',
    color: colors.heading,
  },
  codeInputFilled: {
    borderColor: colors.accentStrong,
    backgroundColor: '#F0FFF8',
  },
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
