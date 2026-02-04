import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons'; // Vamos adicionar ícones
import { RootStackParamList } from '../types';

import HomeScreen from '../screens/HomeScreen';
import GalleryScreen from '../screens/GalleryScreen';
import DetailsScreen from '../screens/DetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

// Configuração visual do Header da Galeria
function GalleryStack() {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerStyle: { backgroundColor: '#0b3d91' }, // Azul NASA
        headerTintColor: '#FFF',
        headerTitleStyle: { fontWeight: 'bold' },
        headerShadowVisible: false, // Remove linha de separação feia
      }}
    >
      <Stack.Screen name="GalleryList" component={GalleryScreen} options={{ title: 'Galeria NASA' }} />
      <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Detalhes' }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false, // <--- MÁGICA AQUI: Remove a barra duplicada das abas
          tabBarStyle: { 
            backgroundColor: '#000', 
            borderTopColor: '#222',
            paddingBottom: 5,
            height: 60
          },
          tabBarActiveTintColor: '#4da6ff',
          tabBarInactiveTintColor: '#666',
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: any;
            if (route.name === 'Do Dia') iconName = focused ? 'planet' : 'planet-outline';
            else if (route.name === 'Galeria') iconName = focused ? 'images' : 'images-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Do Dia" component={HomeScreen} />
        <Tab.Screen name="Galeria" component={GalleryStack} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}