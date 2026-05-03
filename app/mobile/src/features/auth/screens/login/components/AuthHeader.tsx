import { Image, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export function AuthHeader() {
  return (
    <View style={styles.wrapper}>
      <View style={styles.mascotGlow} />
      <Image
        source={require('../../../../../../assets/images/MascoteToNaFila.png')}
        style={styles.mascot}
      />

      <View style={styles.textBlock}>
        <Text
          adjustsFontSizeToFit
          allowFontScaling={false}
          maxFontSizeMultiplier={1}
          minimumFontScale={0.72}
          numberOfLines={1}
          style={styles.title}
        >
          Tô na Fila
        </Text>
        <Text allowFontScaling={false} style={styles.subtitle}>
          Seu lugar reservado, sem estresse.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: spacing.md,
  },
  mascotGlow: {
    position: 'absolute',
    top: 12,
    width: 180,
    height: 180,
    borderRadius: 999,
    backgroundColor: colors.glow,
    opacity: 0.4,
  },
  mascot: {
    width: 192,
    height: 192,
    resizeMode: 'contain',
  },
  textBlock: {
    alignItems: 'center',
    alignSelf: 'stretch',
    gap: spacing.xs,
    width: '100%',
  },
  title: {
    color: colors.heading,
    fontSize: 36,
    fontWeight: '800',
    lineHeight: 42,
    width: '100%',
    paddingHorizontal: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    alignSelf: 'stretch',
    color: colors.textSoft,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
    maxWidth: '100%',
    paddingHorizontal: spacing.md,
    textAlign: 'center',
  },
});
