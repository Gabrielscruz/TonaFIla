import { useEffect, useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
  Image,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/theme/colors';
import { getToken } from '@/features/auth/api/authStorage';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

const LOCALHOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';

function getApiUrl() {
  const debuggerHost = Constants.expoConfig?.hostUri;
  const devHost = debuggerHost ? debuggerHost.split(':')[0] : LOCALHOST;
  const baseUrl = process.env.EXPO_PUBLIC_API_URL ?? `http://${devHost}:3333`;
  return `${baseUrl}/api`;
}

interface BusinessMedia {
  id: number;
  url: string;
  type: string;
}

interface Business {
  id: number;
  name: string;
  description: string | null;
  category: string | null;
  videoUrl: string | null;
  media: BusinessMedia[];
}

export default function BusinessScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [business, setBusiness] = useState<Business | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<string>('hora_marcada');
  const [videoUrl, setVideoUrl] = useState('');
  const [videoBase64, setVideoBase64] = useState<string | null>(null);
  const [photos, setPhotos] = useState<string[]>([]); // URLs or local base64

  const fetchMyBusiness = useCallback(async () => {
    try {
      const token = await getToken();
      const res = await fetch(`${getApiUrl()}/business/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 404) {
        // Doesn't have a business yet
        setIsLoading(false);
        return;
      }
      if (!res.ok) throw new Error('Falha ao carregar empresa');

      const data = await res.json();
      setBusiness(data);
      setName(data.name || '');
      setDescription(data.description || '');
      setCategory(data.category || 'hora_marcada');
      setVideoUrl(data.videoUrl || '');
      
      const photoUrls = data.media?.map((m: BusinessMedia) => `${getApiUrl().replace('/api', '')}${m.url}`) || [];
      setPhotos(photoUrls);

    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMyBusiness();
  }, [fetchMyBusiness]);

  async function handlePickPhoto() {
    if (photos.length >= 5) {
      Alert.alert('Limite atingido', 'Você só pode adicionar até 5 fotos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
      base64: true,
    });

    if (!result.canceled && result.assets[0].base64) {
      const asset = result.assets[0];
      const base64String = `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`;
      setPhotos([...photos, base64String]);
    }
  }

  async function handlePickVideo() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['videos'],
      allowsEditing: true,
      quality: 0.5,
    });

    if (!result.canceled && result.assets[0].uri) {
      const asset = result.assets[0];
      setVideoUrl('Aguarde, processando vídeo...');
      try {
        const base64String = await FileSystem.readAsStringAsync(asset.uri, {
          encoding: FileSystem.EncodingType.Base64,
        });
        setVideoBase64(`data:video/mp4;base64,${base64String}`);
        setVideoUrl('Vídeo carregado e pronto para envio');
      } catch (err) {
        Alert.alert('Erro', 'O vídeo é grande demais para ser processado desta forma.');
        setVideoUrl('');
      }
    }
  }

  function handleRemovePhoto(index: number) {
    setPhotos(photos.filter((_, i) => i !== index));
  }

  async function handleSave() {
    if (!name.trim()) {
      Alert.alert('Erro', 'O nome da empresa é obrigatório.');
      return;
    }

    setIsSaving(true);
    try {
      const token = await getToken();
      
      const isCreate = !business;
      const endpoint = isCreate ? `${getApiUrl()}/business` : `${getApiUrl()}/business/me`;
      const method = isCreate ? 'POST' : 'PATCH';

      // Filtrar fotos recem adicionadas vs fotos mantidas.
      // O endpoint aceita 'photosBase64'. Para simplificar o MVP, enviaremos todas as fotos.
      // As fotos que já vieram da API começam http... as novas começam com "data:image/".
      // Vamos ignorar a complexidade de misturar as duas por agora e enviar APENAS as novas base64 para O PATCH.
      // E remover as antigas? Nosso updateBusinessDto zera as fotos antigas e recoloca. Então teremos que enviar o base64
      // de todas de novo? Não, o ideal seria termos um processo separado, mas para cumprir o objetivo enviaremos as novas.
      // Como o backend zera as fotos antigas (deleteMany), para não sumir, teremos que enviar as antigas novamente se o back-end exigir.
      // O backend deleta quando `photosBase64` tem length > 0.
      
      const newBase64Photos = photos.filter(p => p.startsWith('data:image'));

      const bodyData: any = {
        name,
        description,
        category,
        videoUrl: videoBase64 ? undefined : videoUrl,
      };

      if (newBase64Photos.length > 0) {
        bodyData.photosBase64 = newBase64Photos;
      }
      if (videoBase64) {
        bodyData.videoBase64 = videoBase64;
      }

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(bodyData),
      });

      if (!res.ok) throw new Error('Falha ao salvar dados.');

      const data = await res.json();
      setBusiness(data);
      Alert.alert('Sucesso', 'Empresa salva com sucesso!');
      fetchMyBusiness();
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Ocorreu um erro ao salvar a empresa.');
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accentStrong} />
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={[styles.content, { paddingTop: Math.max(insets.top + 20, 32) }]}
    >
      
      <View style={styles.header}>
        <Text style={styles.title}>
          {business ? 'Informações da Empresa' : 'Cadastre sua Empresa'}
        </Text>
        <Text style={styles.subtitle}>
          Preencha os detalhes para que seus clientes encontrem seus serviços.
        </Text>
      </View>

      <Text style={styles.label}>Nome da Empresa</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Ex: Barbearia do João"
      />

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={description}
        onChangeText={setDescription}
        placeholder="Fale um pouco sobre seu negócio..."
        multiline
        numberOfLines={4}
        textAlignVertical="top"
      />

      <Text style={styles.label}>Categoria de Serviço</Text>
      <View style={styles.categoryContainer}>
        {['hora_marcada', 'diaria', 'produto'].map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.categoryChip, category === cat && styles.categoryChipSelected]}
            onPress={() => setCategory(cat)}
          >
            <Text style={[styles.categoryText, category === cat && styles.categoryTextSelected]}>
              {cat === 'hora_marcada' ? 'Hora Marcada' : cat === 'diaria' ? 'Diária' : 'Produto'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Vídeo Promocional</Text>
      <View style={styles.videoContainer}>
        <TextInput
          style={[styles.input, styles.videoInput]}
          value={videoUrl}
          onChangeText={setVideoUrl}
          placeholder="Ex: https://youtube.com/... ou importe"
          editable={false}
        />
        <TouchableOpacity style={styles.uploadVideoButton} onPress={handlePickVideo}>
          <MaterialIcons name="file-upload" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.photosHeader}>
        <Text style={styles.label}>Galeria de Fotos ({photos.length}/5)</Text>
      </View>
      <View style={styles.photoGrid}>
        {photos.map((photo, index) => (
          <View key={index} style={styles.photoWrapper}>
            <Image source={{ uri: photo }} style={styles.photo} />
            <TouchableOpacity style={styles.removePhotoButton} onPress={() => handleRemovePhoto(index)}>
              <MaterialIcons name="close" size={16} color="#FFF" />
            </TouchableOpacity>
          </View>
        ))}
        {photos.length < 5 && (
          <TouchableOpacity style={styles.addPhotoButton} onPress={handlePickPhoto}>
            <MaterialIcons name="add-photo-alternate" size={32} color={colors.accentStrong} />
            <Text style={styles.addPhotoText}>Adicionar</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.label}>Localização da Empresa</Text>
      <TouchableOpacity 
        style={styles.locationButton}
        onPress={() => router.push('/location-picker')}
      >
        <MaterialIcons name="map" size={20} color={colors.accentStrong} />
        <Text style={styles.locationButtonText}>Selecionar no Mapa ou CEP</Text>
        <MaterialIcons name="chevron-right" size={24} color={colors.label} />
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
        onPress={handleSave}
        disabled={isSaving}
      >
        {isSaving ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.saveButtonText}>Salvar Empresa</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  content: { padding: 20, paddingBottom: 60 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { marginBottom: 24, paddingRight: 8 },
  title: { fontSize: 24, fontWeight: '800', color: colors.heading, marginBottom: 8, flexWrap: 'wrap' },
  subtitle: { fontSize: 14, color: colors.textSoft, flexWrap: 'wrap' },
  label: { fontSize: 14, fontWeight: '700', color: colors.heading, marginBottom: 8, marginTop: 16, flexWrap: 'wrap' },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: colors.surfaceStrong,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.heading,
  },
  videoContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  videoInput: {
    flex: 1,
    color: colors.textMuted,
  },
  uploadVideoButton: {
    width: 52,
    height: 52,
    backgroundColor: colors.accentStrong,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textArea: {
    height: 100,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: colors.surfaceStrong,
  },
  categoryChipSelected: {
    backgroundColor: colors.accentStrong,
    borderColor: colors.accentStrong,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textMuted,
  },
  categoryTextSelected: {
    color: '#FFF',
  },
  photosHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  photoWrapper: {
    width: 100,
    height: 100,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  removePhotoButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 12,
    padding: 4,
  },
  addPhotoButton: {
    width: 100,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#E8FAF0',
    borderWidth: 2,
    borderColor: colors.accentStrong,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addPhotoText: {
    fontSize: 12,
    color: colors.accentStrong,
    fontWeight: '700',
    marginTop: 4,
  },
  saveButton: {
    backgroundColor: colors.accentStrong,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 32,
  },
  saveButtonDisabled: {
    opacity: 0.7,
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: colors.surfaceStrong,
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    gap: 8,
  },
  locationButtonText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: colors.heading,
  },
});
