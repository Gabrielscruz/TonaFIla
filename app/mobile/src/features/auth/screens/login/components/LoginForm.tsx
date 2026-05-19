import { useEffect, useMemo, useState } from 'react';
import { Alert, Platform, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

import { AppButton } from '@/components/ui/AppButton';
import { AppTextField } from '@/components/ui/AppTextField';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { loginWithGoogle } from '@/features/auth/api/loginWithGoogle';
import { loginWithEmail } from '@/features/auth/api/loginWithEmail';
import { GoogleIcon } from './GoogleIcon';

function useGoogleAuthRequest() {
  if (Platform.OS === 'web') {
    return [null, null, null] as const;
  }

  const Google = require('expo-auth-session/providers/google') as typeof import('expo-auth-session/providers/google');

  const googleAndroidClientId = process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;
  const googleIosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
  const googleWebClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;

  return Google.useIdTokenAuthRequest({
    androidClientId: googleAndroidClientId,
    iosClientId: googleIosClientId,
    webClientId: googleWebClientId,
  });
}

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [googleMessage, setGoogleMessage] = useState<string | null>(null);
  const googleAndroidClientId = process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;
  const googleIosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
  const googleWebClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
  const platformGoogleClientId = useMemo(() => {
    if (Platform.OS === 'android') {
      return googleAndroidClientId;
    }

    if (Platform.OS === 'ios') {
      return googleIosClientId;
    }

    return googleWebClientId;
  }, [googleAndroidClientId, googleIosClientId, googleWebClientId]);
  const isGoogleConfigured = Boolean(platformGoogleClientId);
  const googleButtonLabel =
    Platform.OS === 'web' ? 'Google no app mobile' : 'Continuar com Google';
  const isGoogleAvailable = Platform.OS !== 'web' && isGoogleConfigured;

  const [request, response, promptAsync] = useGoogleAuthRequest();

  useEffect(() => {
    if (Platform.OS === 'web') {
      return;
    }

    let isMounted = true;

    async function completeAuthSession() {
      try {
        const WebBrowser = await import('expo-web-browser');

        if (isMounted) {
          WebBrowser.maybeCompleteAuthSession();
        }
      } catch (error) {
        console.error('Falha ao concluir sessao do Google:', error);
      }
    }

    void completeAuthSession();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    async function authenticate() {
      if (response?.type !== 'success') {
        if (response?.type === 'dismiss' || response?.type === 'cancel') {
          setIsGoogleLoading(false);
        }

        return;
      }

      const idToken = response.authentication?.idToken ?? response.params?.id_token;

      if (!idToken) {
        setIsGoogleLoading(false);
        Alert.alert(
          'Google não configurado',
          'O Google não retornou um idToken. Verifique os client IDs do app.',
        );
        return;
      }

      try {
        await loginWithGoogle({ idToken });
        router.replace('/(tabs)');
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Não foi possível concluir o login com Google.';
        Alert.alert('Falha no login', message);
      } finally {
        setIsGoogleLoading(false);
      }
    }

    void authenticate();
  }, [response]);

  function handleGoogleLogin() {
    setGoogleMessage(null);

    if (Platform.OS === 'web') {
      Alert.alert(
        'Google no navegador',
        'Para manter a configuração inicial estável, o login Google foi deixado para o app mobile. Use Android/iOS para esse fluxo.',
      );
      return;
    }

    if (!isGoogleAvailable) {
      Alert.alert(
        'Google não configurado',
        Platform.OS === 'android'
          ? 'Falta EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID no app/mobile/.env. O client ID web sozinho não funciona no Android.'
          : 'Preencha os client IDs do Google no arquivo .env do app mobile.',
      );
      return;
    }

    if (!request) {
      Alert.alert(
        'Google indisponível',
        'Não foi possível inicializar o login com Google. Reinicie o app após ajustar o .env.',
      );
      return;
    }

    setIsGoogleLoading(true);
    void promptAsync();
  }

  async function handleEmailLogin() {
    if (!email || !password) {
      Alert.alert('Dados Incompletos', 'Preencha o e-mail e a senha.');
      return;
    }

    setIsEmailLoading(true);
    setGoogleMessage(null);
    try {
      await loginWithEmail({ email, password });
      router.replace('/(tabs)');
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Falha ao realizar login com e-mail.';
      Alert.alert('Erro ao entrar', msg);
    } finally {
      setIsEmailLoading(false);
    }
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.fields}>
        <AppTextField
          autoCapitalize="none"
          keyboardType="email-address"
          label="E-mail ou Telefone"
          placeholder="ex: seuemail@exemplo.com"
          value={email}
          onChangeText={setEmail}
        />

        <AppTextField
          isPassword
          label="Senha"
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
        />
      </View>

      <TouchableOpacity onPress={() => router.push('/forgot-password')}>
        <Text allowFontScaling={false} style={styles.forgotPassword}>
          Esqueceu a senha?
        </Text>
      </TouchableOpacity>

      <View style={styles.actions}>
        <AppButton iconName="arrow-forward" label="Entrar" onPress={handleEmailLogin} loading={isEmailLoading} />

        <SectionDivider label="Ou continue com" />

        <AppButton
          disabled={!isGoogleAvailable || !request}
          leadingIcon={<GoogleIcon size={18} />}
          label={googleButtonLabel}
          loading={isGoogleLoading}
          onPress={handleGoogleLogin}
          variant="secondary"
        />
      </View>

      {googleMessage ? <Text style={styles.statusMessage}>{googleMessage}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.lg,
  },
  fields: {
    gap: spacing.md,
  },
  forgotPassword: {
    alignSelf: 'stretch',
    color: colors.link,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
    paddingHorizontal: spacing.xs,
    textAlign: 'right',
  },
  actions: {
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
  statusMessage: {
    color: colors.success,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
});
