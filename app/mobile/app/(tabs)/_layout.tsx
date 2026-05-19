import { Tabs } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, Platform, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/theme/colors';

type TabIconName = keyof typeof MaterialIcons.glyphMap;

const tabs: { name: string; title: string; icon: TabIconName }[] = [
  { name: 'index', title: 'Início', icon: 'home' },
  { name: 'queues', title: 'Filas', icon: 'format-list-numbered' },
  { name: 'bookings', title: 'Reservas', icon: 'calendar-today' },
  { name: 'profile', title: 'Perfil', icon: 'person' },
];

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  
  const bottomInset = insets.bottom > 0 ? insets.bottom : 16;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primaryContrast,
        tabBarInactiveTintColor: colors.label,
        tabBarStyle: [
          styles.tabBar,
          { 
            height: 60 + bottomInset,
            paddingBottom: bottomInset - 4,
          }
        ],
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarItemStyle: styles.tabBarItem,
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name={tab.icon} size={size} color={color} />
            ),
          }}
        />
      ))}
      <Tabs.Screen
        name="create-service"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="availability"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0,
    elevation: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -4 },
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  tabBarItem: {
    paddingVertical: 4,
  },
});
