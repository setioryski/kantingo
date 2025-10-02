import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MenuScreen from '../screens/MenuScreen';
import OrderStatusScreen from '../screens/OrderStatusScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Menu" 
        component={MenuScreen} 
        options={{ title: 'KantinGo Menu' }}
      />
      <Stack.Screen 
        name="OrderStatus" 
        component={OrderStatusScreen} 
        options={{ title: 'My Orders' }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;