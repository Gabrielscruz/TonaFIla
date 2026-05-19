import { useEffect, useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

import { colors } from '@/theme/colors';
import { getToken, removeToken } from '@/features/auth/api/authStorage';

const LOCALHOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';

function getApiUrl() {
  const debuggerHost = Constants.expoConfig?.hostUri;
  const devHost = debuggerHost ? debuggerHost.split(':')[0] : LOCALHOST;
  const baseUrl = process.env.EXPO_PUBLIC_API_URL ?? `http://${devHost}:3333`;
  return `${baseUrl}/api`;
}

function getBaseUrl() {
  const debuggerHost = Constants.expoConfig?.hostUri;
  const devHost = debuggerHost ? debuggerHost.split(':')[0] : LOCALHOST;
  return process.env.EXPO_PUBLIC_API_URL ?? `http://${devHost}:3333`;
}

interface UserProfile {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  photoUrl: string | null;
  status: string;
  createdAt: string;
}

export default function ProfileScreen() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');

  const fetchProfile = useCallback(async () => {
    try {
      const token = await getToken();
      if (!token) {
        router.replace('/');
        return;
      }

      const res = await fetch(`${getApiUrl()}/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        if (res.status === 401) {
          await removeToken();
          router.replace('/');
          return;
        }
        throw new Error('Falha ao carregar perfil');
      }

      const data = await res.json();
      setUser(data);
      setEditName(data.name);
      setEditPhone(data.phone || '');
    } catch (error) {
      console.error('Erro ao carregar perfil:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  async function handlePickImage() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissão necessária', 'Precisamos acessar suas fotos para alterar a imagem do perfil.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
      base64: true,
    });

    if (result.canceled || !result.assets[0].base64) return;

    const asset = result.assets[0];
    const mimeType = asset.mimeType || 'image/jpeg';
    const base64String = `data:${mimeType};base64,${asset.base64}`;

    setIsSaving(true);
    try {
      const token = await getToken();
      const res = await fetch(`${getApiUrl()}/users/me`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ photoBase64: base64String }),
      });

      if (!res.ok) throw new Error('Falha ao enviar foto');

      const data = await res.json();
      setUser(data);
      Alert.alert('Sucesso', 'Foto atualizada!');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar a foto.');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleSaveProfile() {
    if (!editName.trim()) {
      Alert.alert('Atenção', 'O nome não pode estar vazio.');
      return;
    }

    setIsSaving(true);
    try {
      const token = await getToken();
      const res = await fetch(`${getApiUrl()}/users/me`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: editName.trim(),
          phone: editPhone.trim() || null,
        }),
      });

      if (!res.ok) throw new Error('Falha ao salvar');

      const data = await res.json();
      setUser(data);
      setIsEditing(false);
      Alert.alert('Sucesso', 'Perfil atualizado!');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar o perfil.');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleLogout() {
    Alert.alert('Sair da conta', 'Deseja realmente sair?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: async () => {
          await removeToken();
          router.replace('/');
        },
      },
    ]);
  }

  const menuItems = [
    { title: 'Criar Novo Serviço', icon: 'add-business', route: '/create-service', color: '#059669' },
    { title: 'Minha Disponibilidade', icon: 'calendar-today', route: '/availability', color: '#10B981' },
    { title: 'Localização do Negócio', icon: 'map', route: '/location-picker', color: '#3B82F6' },
  ];

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={colors.accentStrong} />
      </SafeAreaView>
    );
  }

  const photoUri = user?.photoUrl
    ? (user.photoUrl.startsWith('http')
      ? user.photoUrl
      : `${getApiUrl()}${user.photoUrl}`) + `?t=${new Date().getTime()}`
    : null;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <TouchableOpacity onPress={handlePickImage} style={styles.avatarWrapper} disabled={isSaving}>
            {photoUri ? (
              <Image key={photoUri} source={{ uri: photoUri }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarInitial}>
                  {user?.name?.charAt(0)?.toUpperCase() ?? '?'}
                </Text>
              </View>
            )}
            <View style={styles.cameraIcon}>
              {isSaving ? (
                <ActivityIndicator size={14} color="#FFF" />
              ) : (
                <MaterialIcons name="camera-alt" size={14} color="#FFF" />
              )}
            </View>
          </TouchableOpacity>

          {isEditing ? (
            <View style={styles.editFields}>
              <TextInput
                style={styles.nameInput}
                value={editName}
                onChangeText={setEditName}
                placeholder="Seu nome"
                placeholderTextColor={colors.label}
              />
              <TextInput
                style={styles.phoneInput}
                value={editPhone}
                onChangeText={setEditPhone}
                placeholder="Telefone (opcional)"
                placeholderTextColor={colors.label}
                keyboardType="phone-pad"
              />
              <View style={styles.editActions}>
                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={handleSaveProfile}
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <ActivityIndicator size={16} color="#FFF" />
                  ) : (
                    <Text style={styles.saveButtonText}>Salvar</Text>
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => {
                    setIsEditing(false);
                    setEditName(user?.name ?? '');
                    setEditPhone(user?.phone ?? '');
                  }}
                >
                  <Text style={styles.cancelButtonText}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <>
              <Text style={styles.title}>{user?.name?.toUpperCase()}</Text>
              <Text style={styles.email}>{user?.email}</Text>
              {user?.phone ? <Text style={styles.phone}>{user.phone}</Text> : null}
              <TouchableOpacity style={styles.editButton} onPress={() => setIsEditing(true)}>
                <MaterialIcons name="edit" size={16} color={colors.accentStrong} />
                <Text style={styles.editButtonText}>Editar</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Menu */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ÁREA DO PRESTADOR</Text>
          <View style={styles.menuCard}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={item.route}
                style={[styles.menuItem, index < menuItems.length - 1 && styles.menuItemBorder]}
                onPress={() => router.push(item.route as any)}
              >
                <View style={[styles.iconWrapper, { backgroundColor: `${item.color}15` }]}>
                  <MaterialIcons name={item.icon as any} size={22} color={item.color} />
                </View>
                <Text style={styles.menuItemText}>{item.title}</Text>
                <MaterialIcons name="chevron-right" size={24} color={colors.label} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <MaterialIcons name="logout" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  content: { padding: 20 },
  profileHeader: { alignItems: 'center', marginVertical: 24 },
  avatarWrapper: { position: 'relative', marginBottom: 16, alignSelf: 'center' },
  avatarImage: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: colors.accentStrong,
  },
  avatarCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.accentStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    fontSize: 36,
    fontWeight: '900',
    color: '#FFF',
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.heading,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  title: { fontSize: 22, fontWeight: '900', color: colors.heading, marginBottom: 4, textAlign: 'center', width: '100%' },
  email: { fontSize: 14, color: colors.textMuted, marginBottom: 2 },
  phone: { fontSize: 14, color: colors.textSoft, marginBottom: 8 },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#E8FAF0',
    borderRadius: 20,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.accentStrong,
  },
  editFields: {
    width: '100%',
    alignSelf: 'stretch',
    gap: 12,
    marginTop: 4,
  },
  nameInput: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.surfaceStrong,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    fontWeight: '700',
    color: colors.heading,
    textAlign: 'center',
  },
  phoneInput: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.surfaceStrong,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    fontWeight: '600',
    color: colors.heading,
    textAlign: 'center',
  },
  editActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 4,
  },
  saveButton: {
    backgroundColor: colors.accentStrong,
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 20,
  },
  saveButtonText: { color: '#FFF', fontWeight: '800', fontSize: 14 },
  cancelButton: {
    backgroundColor: '#F1F5F9',
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 20,
  },
  cancelButtonText: { color: colors.textMuted, fontWeight: '700', fontSize: 14 },
  section: { marginTop: 10 },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.textMuted,
    letterSpacing: 1.2,
    marginBottom: 12,
    marginLeft: 4,
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuItemText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: colors.heading,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#EF4444',
  },
});
