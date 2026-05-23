import { Tabs } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';

export default function BusinessLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#FFF',
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTitleStyle: {
          color: colors.heading,
          fontWeight: '700',
        },
        tabBarActiveTintColor: colors.accentStrong,
        tabBarInactiveTintColor: colors.label,
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: colors.surfaceStrong,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'A Empresa',
          tabBarLabel: 'A Empresa',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="storefront" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="services"
        options={{
          title: 'Serviços',
          tabBarLabel: 'Serviços',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="local-offer" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="availability"
        options={{
          title: 'Disponibilidade',
          tabBarLabel: 'Horários',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="calendar-today" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
