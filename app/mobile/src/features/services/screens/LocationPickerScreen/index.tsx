import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '@/theme/colors';

export default function LocationPickerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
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
  const [cep, setCep] = useState('');
  const [address, setAddress] = useState('Nenhum endereço carregado');
  const [isSearchingCep, setIsSearchingCep] = useState(false);

  const onMapPress = () => {
    // Disabled Native Maps
  };

  const handleSearchCep = async () => {
    const numericCep = cep.replace(/\D/g, '');
    if (numericCep.length !== 8) {
      Alert.alert('CEP Inválido', 'Digite um CEP com 8 números.');
      return;
    }
    
    setIsSearchingCep(true);
    try {
      const viaRes = await fetch(`https://viacep.com.br/ws/${numericCep}/json/`);
      const viaData = await viaRes.json();
      
      if (viaData.erro) {
        throw new Error('CEP não encontrado');
      }

      setAddress(`${viaData.logradouro}, ${viaData.bairro}, ${viaData.localidade} - ${viaData.uf}`);

      // Try geocoding with OpenStreetMap Nominatim
      const query = `${viaData.logradouro}, ${viaData.localidade}, ${viaData.uf}, Brazil`;
      const nomRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`);
      const nomData = await nomRes.json();

      if (nomData && nomData.length > 0) {
        const lat = parseFloat(nomData[0].lat);
        const lon = parseFloat(nomData[0].lon);
        setMarker({ latitude: lat, longitude: lon });
        setRegion({
          latitude: lat,
          longitude: lon,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        });
      }

    } catch (error) {
      Alert.alert('Erro', 'Não foi possível encontrar a localização deste CEP.');
    } finally {
      setIsSearchingCep(false);
    }
  };

  const handleConfirm = () => {
    console.log('Selected Location:', marker);
    router.back();
  };

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 32) }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={colors.heading} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Local do Serviço</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.cepContainer}>
        <TextInput
          style={styles.cepInput}
          placeholder="Digite seu CEP..."
          keyboardType="number-pad"
          value={cep}
          onChangeText={setCep}
          maxLength={9}
        />
        <TouchableOpacity style={styles.cepButton} onPress={handleSearchCep} disabled={isSearchingCep}>
          {isSearchingCep ? (
            <ActivityIndicator size="small" color="#FFF" />
          ) : (
            <MaterialIcons name="search" size={24} color="#FFF" />
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <MaterialIcons name="location-city" size={60} color="#CBD5E1" />
          <Text style={styles.placeholderText}>Busca de Localização</Text>
          <Text style={styles.placeholderSubtext}>Insira seu CEP para encontrar o seu negócio.</Text>
        </View>
      </View>

      <View style={[styles.infoCard, { paddingBottom: Math.max(insets.bottom + 24, 40) }]}>
        <View style={styles.addressRow}>
          <MaterialIcons name="location-on" size={24} color={colors.cta} />
          <View style={styles.addressInfo}>
            <Text style={styles.addressTitle}>Localização Selecionada</Text>
            <Text style={styles.addressSubtitle}>{address}</Text>
            <Text style={styles.addressCoord}>
              Lat: {marker.latitude.toFixed(4)}, Lng: {marker.longitude.toFixed(4)}
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmButtonText}>Confirmar Localização</Text>
        </TouchableOpacity>
      </View>
    </View>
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
  cepContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  cepInput: {
    flex: 1,
    height: 48,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: colors.heading,
  },
  cepButton: {
    width: 48,
    height: 48,
    backgroundColor: colors.accentStrong,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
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
    paddingHorizontal: 24,
    paddingTop: 24,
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
    fontSize: 14,
    color: colors.textBody,
    marginTop: 4,
    flexWrap: 'wrap',
  },
  addressCoord: {
    fontSize: 12,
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
    flexWrap: 'wrap',
  },
  placeholderSubtext: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 8,
    textAlign: 'center',
    flexWrap: 'wrap',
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
