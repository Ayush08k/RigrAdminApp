import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TopHeader } from '@/src/components/TopHeader';
import { useAppStore } from '@/src/store';

export default function TabLayout() {
  const { language } = useAppStore();
  const isHindi = language === 'hi';

  return (
    <Tabs
      screenOptions={{
        header: () => <TopHeader />,
        animation: 'shift',
        sceneStyle: {
          backgroundColor: '#0B0F19',
        },
        tabBarActiveTintColor: '#F59E0B',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: {
          backgroundColor: '#0F172A',
          borderTopColor: '#1E293B',
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      {/* 1. Equipment Tab */}
      <Tabs.Screen
        name="index"
        options={{
          title: isHindi ? 'उपकरण' : 'Equipment',
          tabBarLabel: isHindi ? 'उपकरण' : 'Equipment',
          tabBarIcon: ({ color }) => (
            <Ionicons name="construct" size={20} color={color as any} />
          ),
        }}
      />

      {/* 2. Community Tab */}
      <Tabs.Screen
        name="community"
        options={{
          title: isHindi ? 'समुदाय' : 'Community',
          tabBarLabel: isHindi ? 'समुदाय' : 'Community',
          tabBarIcon: ({ color }) => (
            <Ionicons name="chatbubbles" size={20} color={color as any} />
          ),
        }}
      />

      {/* 3. Orders Tab */}
      <Tabs.Screen
        name="orders"
        options={{
          title: isHindi ? 'ऑर्डर्स' : 'Orders',
          tabBarLabel: isHindi ? 'ऑर्डर्स' : 'Orders',
          tabBarIcon: ({ color }) => (
            <Ionicons name="receipt" size={20} color={color as any} />
          ),
        }}
      />

      {/* 4. Parking Tab */}
      <Tabs.Screen
        name="parking"
        options={{
          title: isHindi ? 'पार्किंग' : 'Parking',
          tabBarLabel: isHindi ? 'पार्किंग' : 'Parking',
          tabBarIcon: ({ color }) => (
            <Ionicons name="cube" size={20} color={color as any} />
          ),
        }}
      />

      {/* 5. Other Hub Tab */}
      <Tabs.Screen
        name="other"
        options={{
          title: isHindi ? 'अन्य' : 'Other',
          tabBarLabel: isHindi ? 'अन्य' : 'Other',
          tabBarIcon: ({ color }) => (
            <Ionicons name="apps" size={20} color={color as any} />
          ),
        }}
      />

      {/* Hidden placeholder for legacy two.tsx if needed */}
      <Tabs.Screen
        name="two"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
