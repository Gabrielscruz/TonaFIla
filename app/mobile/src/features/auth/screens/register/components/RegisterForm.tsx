import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { AppButton } from '@/components/ui/AppButton';
import { AppTextField } from '@/components/ui/AppTextField';
import { spacing } from '@/theme/spacing';
import { registerWithEmail } from '@/features/auth/api/registerWithEmail';
import { useRouter } from 'expo-router';

export function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  async function handleRegister() {
    if (!name || !email || !password) {
      Alert.alert('Dados Incompletos', 'Preencha todos os campos.');
      return;
    }
    
    setIsLoading(true);
    try {
      const response = await registerWithEmail({ name, email, password });
      Alert.alert('Sucesso', response.message);
      router.replace('/(tabs)');
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Falha ao criar conta';
      Alert.alert('Erro ao cadastrar', msg);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.fields}>
        <AppTextField
          autoCapitalize="words"
          label="Nome Completo"
          placeholder="ex: João da Silva"
          value={name}
          onChangeText={setName}
        />

        <AppTextField
          autoCapitalize="none"
          keyboardType="email-address"
          label="E-mail"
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

      <View style={styles.actions}>
        <AppButton 
          iconName="person-add" 
          label="Criar Conta" 
          onPress={handleRegister} 
          loading={isLoading} 
        />
      </View>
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
  actions: {
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
});
