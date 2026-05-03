import { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors } from '@/theme/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_MARGIN = 24;
const CARD_GAP = 16;
const CARD_WIDTH = SCREEN_WIDTH - CARD_MARGIN * 2 - CARD_GAP;
const SNAP_INTERVAL = CARD_WIDTH + CARD_GAP;
const CARD_HEIGHT = 200;

interface BannerSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaLabel: string;
}

const slides: BannerSlide[] = [
  {
    id: '1',
    tag: 'Destaque do Mês',
    title: 'Vintage Barbershop',
    subtitle: 'Cortes clássicos e barbas esculpidas. Atendimento premium.',
    imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=400&fit=crop',
    ctaLabel: 'Entrar na Fila',
  },
  {
    id: '2',
    tag: 'Promoção',
    title: 'AuAu Pet Style',
    subtitle: '20% de desconto no banho + tosa nesta semana!',
    imageUrl: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=800&h=400&fit=crop',
    ctaLabel: 'Ver Mais',
  },
  {
    id: '3',
    tag: 'Novo',
    title: 'Spazzio Beleza',
    subtitle: 'Tratamentos faciais com tecnologia avançada. Agende já!',
    imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=400&fit=crop',
    ctaLabel: 'Reservar',
  },
];

export function HomeCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  function handleScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SNAP_INTERVAL);
    setActiveIndex(index);
  }

  function renderSlide({ item }: { item: BannerSlide }) {
    return (
      <View style={styles.slideWrapper}>
        <ImageBackground
          source={{ uri: item.imageUrl }}
          style={styles.slideImage}
          imageStyle={styles.slideImageInner}
          resizeMode="cover"
        >
          <LinearGradient
            colors={['transparent', 'rgba(17,28,45,0.85)']}
            style={styles.gradient}
          >
            <View style={styles.slideContent}>
              <View style={styles.tagContainer}>
                <Text style={styles.tag}>{item.tag}{'\u00A0'}</Text>
              </View>
              <Text style={styles.slideTitle}>{item.title}{'\u00A0'}</Text>
              <Text style={styles.slideSubtitle}>
                {item.subtitle}
              </Text>
              <Pressable style={styles.ctaButton}>
                <Text style={styles.ctaText}>{item.ctaLabel}</Text>
              </Pressable>
            </View>
          </LinearGradient>
        </ImageBackground>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={SNAP_INTERVAL}
        decelerationRate="fast"
        contentContainerStyle={styles.listContent}
        onMomentumScrollEnd={handleScroll}
      />
      {/* Pagination dots */}
      <View style={styles.dotsContainer}>
        {slides.map((slide, index) => (
          <View
            key={slide.id}
            style={[
              styles.dot,
              index === activeIndex ? styles.dotActive : styles.dotInactive,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
    marginHorizontal: 4,
  },
  listContent: {
    paddingHorizontal: CARD_MARGIN,
  },
  slideWrapper: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 24,
    overflow: 'hidden',
    marginRight: CARD_GAP,
  },
  slideImage: {
    flex: 1,
  },
  slideImageInner: {
    borderRadius: 24,
  },
  gradient: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  slideContent: {
    padding: 20,
  },
  tagContainer: {
    alignSelf: 'flex-start',
    backgroundColor: colors.cta,
    borderRadius: 999,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    minWidth: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tag: {
    color: colors.primaryContrast,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    includeFontPadding: false,
    paddingRight: 4,
    paddingLeft: 2,
    overflow: 'visible',
    flexShrink: 0,
  },
  slideTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
    includeFontPadding: false,
    overflow: 'visible',
    flexShrink: 0,
  },
  slideSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 12,
    includeFontPadding: false,
  },
  ctaButton: {
    alignSelf: 'flex-start',
    backgroundColor: colors.cta,
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  ctaText: {
    color: colors.primaryContrast,
    fontSize: 13,
    fontWeight: '800',
  },
  dotsContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 14,
    gap: 8,
  },
  dot: {
    borderRadius: 999,
    height: 8,
  },
  dotActive: {
    backgroundColor: colors.cta,
    width: 24,
  },
  dotInactive: {
    backgroundColor: colors.surfaceStrong,
    width: 8,
  },
});
