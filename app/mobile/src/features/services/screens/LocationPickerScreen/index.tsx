import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import colors from '@/theme/colors';
let MapView: any, Marker: any;
try {
  const Maps = require('react-native-maps');
  MapView = Maps.default;
  Marker = Maps.Marker;
} catch (e) {
  console.warn('MapView not available');
}

export default function LocationPickerScreen() {
  const router = useRouter();
  const [region, setRegion] = useState({
    latitude: -23.5505,
    longitude: -46.6333,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });

  const [marker, setMarker] = useState({
    latitude: -23.5505,
    longitude: -46.6333,
  });

  const onMapPress = (e: any) => {
    if (e.nativeEvent && e.nativeEvent.coordinate) {
      setMarker(e.nativeEvent.coordinate);
    }
  };

  const handleConfirm = () => {
    console.log('Selected Location:', marker);
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={colors.heading} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Local do Serviço</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.mapContainer}>
        {MapView ? (
          <MapView
            style={styles.map}
            initialRegion={region}
            onPress={onMapPress}
          >
            <Marker coordinate={marker} />
          </MapView>
        ) : (
          <View style={styles.mapPlaceholder}>
            <MaterialIcons name="map" size={60} color="#CBD5E1" />
            <Text style={styles.placeholderText}>O Mapa não pôde ser carregado.</Text>
            <Text style={styles.placeholderSubtext}>Certifique-se de que o Expo Go está atualizado.</Text>
            <TouchableOpacity style={styles.retryButton} onPress={() => router.back()}>
              <Text style={styles.retryText}>Voltar e Tentar Novamente</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.infoCard}>
        <View style={styles.addressRow}>
          <MaterialIcons name="location-on" size={24} color={colors.cta} />
          <View style={styles.addressInfo}>
            <Text style={styles.addressTitle}>Localização Selecionada</Text>
            <Text style={styles.addressSubtitle}>
              Lat: {marker.latitude.toFixed(4)}, Lng: {marker.longitude.toFixed(4)}
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmButtonText}>Confirmar Localização</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.heading,
  },
  mapContainer: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  infoCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  addressInfo: {
    flex: 1,
  },
  addressTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.heading,
  },
  addressSubtitle: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  placeholderText: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.heading,
    marginTop: 20,
    textAlign: 'center',
  },
  placeholderSubtext: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 8,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 30,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  retryText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.cta,
  },
});
