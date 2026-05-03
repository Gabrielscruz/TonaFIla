import { Component, ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  errorMessage: string | null;
}

export class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = {
    errorMessage: null,
  };

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return {
      errorMessage: error.message || 'O app encontrou um erro inesperado.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('App render error:', error);
  }

  handleRetry = () => {
    this.setState({ errorMessage: null });
  };

  render() {
    if (this.state.errorMessage) {
      return (
        <View style={styles.screen}>
          <View style={styles.card}>
            <Text style={styles.title}>Falha ao renderizar a tela</Text>
            <Text style={styles.message}>{this.state.errorMessage}</Text>
            <Pressable onPress={this.handleRetry} style={styles.button}>
              <Text style={styles.buttonLabel}>Tentar novamente</Text>
            </Pressable>
          </View>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  card: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: colors.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.surfaceStrong,
    padding: spacing.lg,
    gap: spacing.md,
  },
  title: {
    color: colors.heading,
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
  },
  message: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 21,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: colors.cta,
    borderRadius: 999,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  buttonLabel: {
    color: colors.primaryContrast,
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 18,
  },
});
