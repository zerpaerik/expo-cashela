import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RatesScreen from '../screens/RatesScreen';
import SendMoneyScreen from '../screens/SendMoneyScreen';
import StatusScreen from '../screens/StatusScreen';
import TransactionsScreen from '../screens/TransactionsScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen name="Rates" component={RatesScreen} options={{ title: 'Exchange Rates' }} />
        <Stack.Screen name="SendMoney" component={SendMoneyScreen} options={{ title: 'Send Money' }} />
        <Stack.Screen name="Status" component={StatusScreen} options={{ title: 'Transaction' }} />
        <Stack.Screen name="Transactions" component={TransactionsScreen} options={{ title: 'Transactions' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
