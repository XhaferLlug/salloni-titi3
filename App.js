import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppProvider } from './context/AppContext';

import HomeScreen from './screens/HomeScreen';
import ContactScreen from './screens/ContactScreen';
import AboutusScreen from './screens/AboutusScreen';
import APIScreen from './screens/APIScreen';
import BookingScreen from './screens/BookingScreen';
import FAQsScreen from './screens/FAQsScreen';
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="API" component={APIScreen} />
          <Stack.Screen name="About Us" component={AboutusScreen} />
          <Stack.Screen name="Contact" component={ContactScreen} />
          <Stack.Screen name="Booking" component={BookingScreen} />
           <Stack.Screen name="FAQs" component={FAQsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}
