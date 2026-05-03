import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppErrorBoundary } from '@/components/app/AppErrorBoundary';

export default function RootLayout() {
  const [globalError, setGlobalError] = useState<string | null>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      return;
    }

    const handleWindowError = (event: ErrorEvent) => {
      setGlobalError(event.message || 'Erro inesperado no navegador.');
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason =
        event.reason instanceof Error
          ? event.reason.message
          : typeof event.reason === 'string'
            ? event.reason
            : 'Promise rejeitada sem mensagem.';

      setGlobalError(reason);
    };

    window.addEventListener('error', handleWindowError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    return () => {
      window.removeEventListener('error', handleWindowError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    };
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppErrorBoundary>
        <SafeAreaProvider>
          {globalError ? (
            <View style={styles.globalErrorBanner}>
              <Text style={styles.globalErrorTitle}>Erro global no navegador</Text>
              <Text style={styles.globalErrorMessage}>{globalError}</Text>
            </View>
          ) : null}
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: '#F5F7FA' },
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="register" />
            <Stack.Screen name="(tabs)" options={{ gestureEnabled: false }} />
          </Stack>
        </SafeAreaProvider>
      </AppErrorBoundary>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  globalErrorBanner: {
    backgroundColor: '#FFF1F0',
    borderBottomColor: '#F2B8B5',
    borderBottomWidth: 1,
    gap: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  globalErrorTitle: {
    color: '#8E1B10',
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 18,
  },
  globalErrorMessage: {
    color: '#8E1B10',
    fontSize: 13,
    lineHeight: 18,
  },
});
