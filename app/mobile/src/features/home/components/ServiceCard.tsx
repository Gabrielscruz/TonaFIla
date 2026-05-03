import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import { colors } from '@/theme/colors';
import type { MockService } from '../data/mockServices';

interface ServiceCardProps {
  service: MockService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const hasQueue = service.waitPeople > 0;

  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: service.imageUrl }} style={styles.image} resizeMode="cover" />
        {/* Rating badge */}
        <View style={styles.ratingBadge}>
          <MaterialIcons name="star" size={12} color="#F59E0B" />
          <Text style={styles.ratingText}>{service.rating}{'\u00A0'}</Text>
        </View>
        {/* Open/Closed badge */}
        {!service.isOpen && (
          <View style={styles.closedBadge}>
            <Text style={styles.closedText}>Fechado{'\u00A0'}</Text>
          </View>
        )}
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.name}>
            {service.name}{'\u00A0'}
          </Text>
          <Text style={styles.distance}>{service.distance}</Text>
        </View>

        <Text style={styles.description}>
          {service.description}
        </Text>

        <View style={styles.footer}>
          <View style={styles.waitInfo}>
            <Text style={styles.waitLabel}>Espera atual</Text>
            <Text style={styles.waitValue}>{service.waitTime}</Text>
          </View>

          <Pressable
            style={[styles.ctaButton, hasQueue ? styles.ctaQueue : styles.ctaReserve]}
          >
            <Text
              style={[styles.ctaText, hasQueue ? styles.ctaQueueText : styles.ctaReserveText]}
            >
              {hasQueue ? 'Fila' : 'Reservar'}
            </Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardPressed: {
    transform: [{ translateY: -2 }],
    shadowOpacity: 0.08,
  },
  imageContainer: {
    height: 140,
    position: 'relative',
  },
  image: {
    height: '100%',
    width: '100%',
  },
  ratingBadge: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 999,
    flexDirection: 'row',
    gap: 3,
    paddingHorizontal: 12,
    paddingVertical: 5,
    minWidth: 40,
    justifyContent: 'center',
    position: 'absolute',
    right: 12,
    top: 12,
    alignSelf: 'flex-start',
  },
  ratingText: {
    color: colors.heading,
    fontSize: 11,
    fontWeight: '800',
    includeFontPadding: false,
    paddingRight: 2,
    flexShrink: 0,
  },
  closedBadge: {
    backgroundColor: 'rgba(186,26,26,0.85)',
    borderRadius: 999,
    left: 12,
    minWidth: 90,
    paddingHorizontal: 14,
    paddingVertical: 6,
    justifyContent: 'center',
    position: 'absolute',
    top: 12,
    alignSelf: 'flex-start',
  },
  closedText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.2,
    includeFontPadding: false,
    paddingRight: 2,
    paddingLeft: 2,
    flexShrink: 0,
    textTransform: 'uppercase',
  },
  content: {
    gap: 8,
    padding: 16,
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  name: {
    color: colors.heading,
    fontSize: 16,
    fontWeight: '800',
    marginRight: 8,
    overflow: 'visible',
    flexShrink: 0,
  },
  distance: {
    color: colors.label,
    fontSize: 12,
    fontWeight: '500',
  },
  description: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
  },
  footer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  waitInfo: {
    gap: 2,
  },
  waitLabel: {
    color: colors.label,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  waitValue: {
    color: colors.heading,
    fontSize: 14,
    fontWeight: '800',
  },
  ctaButton: {
    borderRadius: 999,
    minWidth: 70,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  ctaReserve: {
    backgroundColor: colors.heading,
  },
  ctaQueue: {
    backgroundColor: colors.cta,
  },
  ctaText: {
    fontSize: 13,
    fontWeight: '800',
  },
  ctaReserveText: {
    color: '#FFFFFF',
  },
  ctaQueueText: {
    color: colors.primaryContrast,
  },
});
