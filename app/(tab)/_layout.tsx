import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React, { useCallback, useState } from 'react'
import { Tabs, useFocusEffect } from 'expo-router'
import { Book, BookDown, History, Home, Hourglass, List, User } from '@tamagui/lucide-icons'
import AsyncStorage from '@react-native-async-storage/async-storage'
import RequestingServicesView from '@app/(tab)/requesting-services';

const TabLayout = () => {

  const [carrierType, setCarrierType] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const fetchCarrierType = async () => {
        setLoading(true);
        const storedCarrierType = await AsyncStorage.getItem('userLoggedRole');
        setCarrierType(storedCarrierType);
        setLoading(false);
      };
      fetchCarrierType();
    }, [])
  );

  // Mostrar loader mientras se carga el tipo de carrier
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#faf4f4' }}>
        <ActivityIndicator size="large" color="#da0f32" />
      </View>
    );
  }

  return (
    <Tabs
      screenOptions={{
        tabBarStyle: { height: 70, backgroundColor: '#faf4f4' },
        tabBarActiveTintColor: '#da0f32',
        tabBarInactiveTintColor: 'black',
        tabBarActiveBackgroundColor: '#faf4f4',
        tabBarInactiveBackgroundColor: '#faf4f4',
        tabBarLabelStyle: { fontSize: 15, marginBottom: 10 },
        tabBarIconStyle: { marginTop: 10 },
      }}>

      <Tabs.Screen
        name="motorized-home"
        options={{
          title: 'Inicio',
          headerShown: false,
          tabBarItemStyle: carrierType !== 'DEDICATED_MOTORIZED' ? { display: 'none' } : {},
          tabBarIcon: ({ color }) => <Home size={28} color={color} />,
        }}
      />

      <Tabs.Screen
        name="requesting-services"
        options={{
          tabBarItemStyle: (carrierType === 'DEDICATED_MOTORIZED' || 
                            carrierType === 'DEDICATED_CARRIER' || 
                            carrierType === 'ONDEMAND_MOTORIZED') 
                            ? { display: 'none' } 
                            : {},
          headerShown: false,
          title: 'Solicitudes',
          tabBarIcon: ({ color }) => <List size={28} color={color} />,
        }}
      />

      <Tabs.Screen
        name="assigned-services"
        options={{
          //tabBarItemStyle: carrierType === 'DEDICATED_MOTORIZED' ? { display: 'none' } : {},
          //tabBarStyle: { display: 'none' },
          headerShown: false,
          title: 'Asignados',
          tabBarIcon: ({ color }) => <BookDown size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="services-history"
        options={{
          headerShown: false,
          title: 'Historial',
          tabBarIcon: ({ color }) => <History size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          title: 'Perfil',
          tabBarIcon: ({ color }) => <User size={28} color={color} />,
        }}
      />
    </Tabs>
  );
}

export default TabLayout

const styles = StyleSheet.create({})