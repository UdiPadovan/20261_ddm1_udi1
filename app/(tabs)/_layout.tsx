import { Tabs } from 'expo-router';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={28} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="1MIN"
        options={{
          title: '1MIN',
          tabBarIcon: ({ color }) => (
            <Ionicons name="key-outline" size={28} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="2MIN"
        options={{
          title: '2MIN',
          tabBarIcon: ({ color }) => (
            <Ionicons name="book-outline" size={28} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="3MIN"
        options={{
          title: '3MIN',
          tabBarIcon: ({ color }) => (
            <Ionicons name="desktop-outline" size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}