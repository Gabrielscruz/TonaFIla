import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  SafeAreaView,
} from 'react-native';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

import * as ImagePicker from 'expo-image-picker';

export default function CreateServiceScreen() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    duration: '45 min',
    hasMaterials: false,
    hasCertificate: false,
    image: null as string | null,
    location: null as any,
  });

  const handleImagePick = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setFormData({ ...formData, image: result.assets[0].uri });
    }
  };

  const handleLocationPick = () => {
    router.push('/location-picker');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={colors.heading} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Novo Serviço</Text>
        <View style={styles.avatarPlaceholder}>
          <Text>👤</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.imageSection}>
          <TouchableOpacity onPress={handleImagePick} style={styles.imagePlaceholder}>
             {formData.image ? (
               <Image source={{ uri: formData.image }} style={styles.previewImage} />
             ) : (
               <MaterialIcons name="add-a-photo" size={40} color={colors.textMuted} />
             )}
          </TouchableOpacity>
        </View>

        <View style={styles.heroText}>
          <Text style={styles.title}>Configure seu portfólio</Text>
          <Text style={styles.subtitle}>
            Adicione detalhes do serviço para começar a receber agendamentos.
          </Text>
        </View>

        <View style={styles.formCard}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>NOME DO SERVIÇO</Text>
            <View style={styles.inputWrapper}>
              <MaterialIcons name="content-cut" size={20} color={colors.textMuted} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Ex: Corte de Cabelo Moderno"
                value={formData.title}
                onChangeText={(text) => setFormData({ ...formData, title: text })}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>CATEGORIA</Text>
            <TouchableOpacity style={styles.inputWrapper}>
              <MaterialIcons name="category" size={20} color={colors.textMuted} style={styles.inputIcon} />
              <Text style={styles.inputText}>Selecionar Categoria</Text>
              <MaterialIcons name="keyboard-arrow-down" size={24} color={colors.textMuted} />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>PREÇO (R$)</Text>
            <View style={styles.inputWrapper}>
              <MaterialIcons name="payments" size={20} color={colors.textMuted} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="0,00"
                keyboardType="numeric"
                value={formData.price}
                onChangeText={(text) => setFormData({ ...formData, price: text })}
              />
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>DURAÇÃO (MIN)</Text>
              <TouchableOpacity style={styles.inputWrapper}>
                <MaterialIcons name="access-time" size={20} color={colors.textMuted} style={styles.inputIcon} />
                <Text style={styles.inputText}>{formData.duration}</Text>
                <MaterialIcons name="keyboard-arrow-down" size={24} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
            
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>LOCALIZAÇÃO</Text>
              <TouchableOpacity style={styles.inputWrapper} onPress={handleLocationPick}>
                <MaterialIcons name="map" size={20} color={colors.textMuted} style={styles.inputIcon} />
                <Text style={styles.inputText} numberOfLines={1}>
                  {formData.location ? 'Definido' : 'Definir'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.extraOptions}>
            <Text style={[styles.label, { marginBottom: 16 }]}>OPÇÕES EXTRAS</Text>
            <View style={styles.optionsRow}>
              <TouchableOpacity
                style={[styles.optionButton, formData.hasMaterials && styles.optionActive]}
                onPress={() => setFormData({ ...formData, hasMaterials: !formData.hasMaterials })}
              >
                <MaterialIcons name="business-center" size={24} color={formData.hasMaterials ? colors.cta : colors.textMuted} />
                <Text style={styles.optionText}>Materiais inclusos</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.optionButton, formData.hasCertificate && styles.optionActive]}
                onPress={() => setFormData({ ...formData, hasCertificate: !formData.hasCertificate })}
              >
                <MaterialIcons name="verified" size={24} color={formData.hasCertificate ? colors.cta : colors.textMuted} />
                <Text style={styles.optionText}>Certificado</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Salvar Serviço</Text>
            <MaterialIcons name="check-circle" size={20} color={colors.primaryContrast} />
          </TouchableOpacity>
          <Text style={styles.saveNote}>
            AO SALVAR, O SERVIÇO FICARÁ VISÍVEL IMEDIATAMENTE PARA SEUS CLIENTES
          </Text>
        </View>

        <View style={styles.previewSection}>
          <Text style={styles.previewTitle}>Como o cliente verá:</Text>
          <View style={styles.previewCard}>
            <View style={styles.previewIconWrapper}>
               <MaterialIcons name="content-cut" size={24} color="#8B4513" />
            </View>
            <View style={styles.previewInfo}>
              <Text style={styles.previewServiceName}>{formData.title || 'Corte de Cabelo'}</Text>
              <View style={styles.previewDurationRow}>
                <MaterialIcons name="access-time" size={14} color={colors.textMuted} />
                <Text style={styles.previewDurationText}>{formData.duration}</Text>
              </View>
            </View>
            <View style={styles.previewPriceWrapper}>
              <Text style={styles.previewPriceLabel}>R$</Text>
              <Text style={styles.previewPriceValue}>{formData.price || '50'}</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#F59E0B" />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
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
  avatarPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: colors.cta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  imageSection: {
    alignItems: 'center',
    marginTop: 30,
  },
  imagePlaceholder: {
    width: 120,
    height: 120,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  heroText: {
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#492D1F',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 30,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 3,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
    color: '#492D1F',
    marginBottom: 8,
    letterSpacing: 1,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F3F5',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.heading,
  },
  inputText: {
    flex: 1,
    fontSize: 15,
    color: colors.heading,
  },
  extraOptions: {
    marginTop: 10,
    marginBottom: 24,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  optionButton: {
    flex: 1,
    height: 80,
    backgroundColor: '#F1F3F5',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  optionActive: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FEF3C7',
  },
  optionText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#492D1F',
    textAlign: 'center',
    marginTop: 6,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cta,
    height: 60,
    borderRadius: 16,
    gap: 10,
    shadowColor: colors.cta,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  saveButtonText: {
    color: colors.primaryContrast,
    fontSize: 18,
    fontWeight: '800',
  },
  saveNote: {
    fontSize: 9,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 12,
    textTransform: 'uppercase',
  },
  previewSection: {
    marginTop: 40,
    paddingHorizontal: 20,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#492D1F',
    marginBottom: 16,
  },
  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  previewIconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#FFFBEB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  previewInfo: {
    flex: 1,
  },
  previewServiceName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#492D1F',
  },
  previewDurationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  previewDurationText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  previewPriceWrapper: {
    alignItems: 'flex-end',
    marginRight: 12,
  },
  previewPriceLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#492D1F',
  },
  previewPriceValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#492D1F',
  },
});
