import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { HomeCarousel } from '../../components/HomeCarousel';
import { CategoryChips } from '../../components/CategoryChips';
import { ServiceCard } from '../../components/ServiceCard';
import { mockServices } from '../../data/mockServices';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoText}>🟡</Text>
            </View>
            <Text style={styles.appName}>Tô na Fila{'\u00A0'}</Text>
          </View>
          <View style={styles.headerRight}>
            <MaterialIcons name="search" size={24} color={colors.heading} />
            <MaterialIcons name="notifications-none" size={24} color={colors.heading} />
          </View>
        </View>

        {/* Hero text */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>Descubra serviços perto de você.{'\u00A0'}</Text>
          <Text style={styles.heroSubtitle}>
            Evite esperas desnecessárias. Encontre, reserve e acompanhe sua fila em tempo real.
          </Text>
        </View>

        {/* Categories */}
        <CategoryChips />

        {/* Carousel */}
        <View style={styles.sectionSpacing}>
          <HomeCarousel />
        </View>

        {/* Services Section */}
        <View style={styles.servicesSection}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Serviços Próximos</Text>
              <Text style={styles.sectionSubtitle}>Baseado na sua localização atual</Text>
            </View>
            <View style={styles.seeAllButton}>
              <Text style={styles.seeAllText}>Ver todos</Text>
              <MaterialIcons name="arrow-forward" size={16} color={colors.heading} />
            </View>
          </View>

          <View style={styles.cardsGrid}>
            {mockServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </View>
        </View>

        {/* Spacing for bottom tab bar */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerLeft: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  logoCircle: {
    alignItems: 'center',
    backgroundColor: '#FFF8E1',
    borderRadius: 999,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  logoText: {
    fontSize: 20,
  },
  appName: {
    color: colors.heading,
    fontSize: 22,
    fontWeight: '900',
    width: 180,
    letterSpacing: 0,
    includeFontPadding: false,
    overflow: 'visible',
    alignSelf: 'flex-start',
    flexShrink: 0,
  },
  headerRight: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  heroSection: {
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  heroTitle: {
    color: colors.heading,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 38,
    includeFontPadding: false,
    overflow: 'visible',
    flexShrink: 0,
    marginBottom: 8,
  },
  heroSubtitle: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  sectionSpacing: {
    marginTop: spacing.lg,
  },
  servicesSection: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  sectionHeader: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.heading,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 2,
  },
  sectionSubtitle: {
    color: colors.textMuted,
    fontSize: 13,
  },
  seeAllButton: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4,
  },
  seeAllText: {
    color: colors.heading,
    fontSize: 13,
    fontWeight: '700',
  },
  cardsGrid: {
    gap: 20,
  },
});
