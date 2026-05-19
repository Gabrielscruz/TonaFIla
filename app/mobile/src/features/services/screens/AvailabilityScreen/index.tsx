import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  SafeAreaView,
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors } from '@/theme/colors';

const DAYS_OF_WEEK = [
  { id: 1, name: 'Segunda-feira' },
  { id: 2, name: 'Terça-feira' },
  { id: 3, name: 'Quarta-feira' },
  { id: 4, name: 'Quinta-feira' },
  { id: 5, name: 'Sexta-feira' },
  { id: 6, name: 'Sábado' },
  { id: 0, name: 'Domingo', closed: true },
];

export default function AvailabilityScreen() {
  const router = useRouter();
  const [schedule, setSchedule] = useState(
    DAYS_OF_WEEK.map((day) => ({
      ...day,
      isOpen: !day.closed,
      start: '08:00 AM',
      end: '06:00 PM',
    }))
  );

  const toggleDay = (id: number) => {
    setSchedule((prev) =>
      prev.map((day) =>
        day.id === id ? { ...day, isOpen: !day.isOpen } : day
      )
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerTitleRow}>
          <View style={styles.logoCircle}>
             <Text style={styles.logoEmoji}>👤</Text>
          </View>
          <Text style={styles.headerLogoText}>Tô na Fila</Text>
        </View>
        <TouchableOpacity>
          <MaterialIcons name="notifications-none" size={26} color={colors.heading} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.introSection}>
          <Text style={styles.preTitle}>ÁREA DO PRESTADOR</Text>
          <Text style={styles.title}>Defina sua Disponibilidade</Text>
          <Text style={styles.subtitle}>
            Configure os dias e horários que você estará pronto para receber seus clientes. Mantenha sua agenda organizada e produtiva.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Cronograma Semanal</Text>
          <View style={styles.syncStatus}>
            <MaterialIcons name="sync" size={14} color="#10B981" />
            <Text style={styles.syncText}>Sincronizado</Text>
          </View>
        </View>

        {schedule.map((day) => (
          <View key={day.id} style={[styles.dayCard, !day.isOpen && styles.dayCardClosed]}>
            <View style={styles.dayHeader}>
              <View>
                <Text style={styles.dayName}>{day.name}</Text>
                <Text style={[styles.dayStatus, day.isOpen ? styles.statusOpen : styles.statusClosed]}>
                  {day.isOpen ? 'DISPONÍVEL' : 'FECHADO'}
                </Text>
              </View>
              <Switch
                value={day.isOpen}
                onValueChange={() => toggleDay(day.id)}
                trackColor={{ false: '#E2E8F0', true: '#10B981' }}
                thumbColor="#FFFFFF"
              />
            </View>

            {day.isOpen ? (
              <View style={styles.timeRow}>
                <View style={styles.timeInputGroup}>
                  <Text style={styles.timeLabel}>INÍCIO</Text>
                  <TouchableOpacity style={styles.timeWrapper}>
                    <Text style={styles.timeText}>{day.start}</Text>
                    <MaterialIcons name="access-time" size={18} color={colors.textMuted} />
                  </TouchableOpacity>
                </View>

                <Text style={styles.separator}>—</Text>

                <View style={styles.timeInputGroup}>
                  <Text style={styles.timeLabel}>TÉRMINO</Text>
                  <TouchableOpacity style={styles.timeWrapper}>
                    <Text style={styles.timeText}>{day.end}</Text>
                    <MaterialIcons name="access-time" size={18} color={colors.textMuted} />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.removeButton}>
                  <MaterialIcons name="delete-outline" size={24} color={colors.heading} />
                </TouchableOpacity>
              </View>
            ) : (
              <Text style={styles.closedNote}>Folga semanal configurada</Text>
            )}
          </View>
        ))}

        <TouchableOpacity style={styles.historyButton}>
          <MaterialIcons name="history" size={20} color={colors.heading} />
          <Text style={styles.historyButtonText}>Ver Histórico</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Salvar Alterações</Text>
          <MaterialIcons name="check-circle" size={20} color={colors.primaryContrast} />
        </TouchableOpacity>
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
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoCircle: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.heading,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoEmoji: {
    fontSize: 16,
  },
  headerLogoText: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.heading,
  },
  scrollContent: {
    paddingBottom: 110,
  },
  introSection: {
    padding: 24,
  },
  preTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#10B981',
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.heading,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 12,
    lineHeight: 22,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 20,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.heading,
  },
  syncStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  syncText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10B981',
  },
  dayCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
  },
  dayCardClosed: {
    backgroundColor: '#F1F5F9',
    borderLeftColor: '#CBD5E1',
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  dayName: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.heading,
  },
  dayStatus: {
    fontSize: 11,
    fontWeight: '800',
    marginTop: 4,
  },
  statusOpen: {
    color: '#10B981',
  },
  statusClosed: {
    color: colors.textMuted,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  timeInputGroup: {
    flex: 1,
  },
  timeLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.textMuted,
    marginBottom: 6,
  },
  timeWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.heading,
  },
  separator: {
    color: '#CBD5E1',
    marginBottom: 12,
  },
  removeButton: {
    padding: 8,
    marginBottom: 4,
  },
  closedNote: {
    fontSize: 13,
    fontStyle: 'italic',
    color: colors.textMuted,
  },
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 24,
    marginTop: 10,
    marginBottom: 20,
    height: 50,
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    gap: 8,
  },
  historyButtonText: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.heading,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 24,
    height: 60,
    backgroundColor: '#059669',
    borderRadius: 12,
    gap: 10,
    shadowColor: '#059669',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
