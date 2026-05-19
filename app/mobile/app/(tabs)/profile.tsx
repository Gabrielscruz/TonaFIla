import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { colors } from '@/theme/colors';

export default function ProfileScreen() {
  const router = useRouter();

  const menuItems = [
    { 
      title: 'Criar Novo Serviço', 
      icon: 'add-business', 
      route: '/create-service',
      color: '#059669'
    },
    { 
      title: 'Minha Disponibilidade', 
      icon: 'calendar-today', 
      route: '/availability',
      color: '#10B981'
    },
    { 
      title: 'Localização do Negócio', 
      icon: 'map', 
      route: '/location-picker',
      color: '#3B82F6'
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
          <Text style={styles.title}>Meu Perfil</Text>
          <Text style={styles.subtitle}>Gerencie sua conta e serviços</Text>
        </View>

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

        <TouchableOpacity style={styles.logoutButton}>
          <MaterialIcons name="logout" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Sair da Conta</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  content: { padding: 20 },
  profileHeader: { alignItems: 'center', marginVertical: 32 },
  avatarCircle: { 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    backgroundColor: '#E2E8F0', 
    alignItems: 'center', 
    justifyContent: 'center',
    marginBottom: 16
  },
  avatarEmoji: { fontSize: 40 },
  title: { fontSize: 24, fontWeight: '900', color: colors.heading, marginBottom: 4 },
  subtitle: { fontSize: 14, color: colors.textMuted },
  section: { marginTop: 10 },
  sectionTitle: { 
    fontSize: 12, 
    fontWeight: '800', 
    color: colors.textMuted, 
    letterSpacing: 1.2, 
    marginBottom: 12,
    marginLeft: 4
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
