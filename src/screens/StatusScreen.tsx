import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import Button from '../components/Button';
import { useTransactionsStore } from '../store/transactions';
import { formatCurrency } from '../utils/formatters';


type Props = NativeStackScreenProps<RootStackParamList, 'Status'>;

export default function StatusScreen({ route, navigation }: Props) {
  const { currency, rate, amountUSD } = route.params;
  const [status, setStatus] = useState<'Processing' | 'Completed'>('Processing');
  const addedRef = useRef(false);
  const addTransaction = useTransactionsStore((s) => s.addTransaction);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus('Completed');
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (status === 'Completed' && !addedRef.current) {
      addedRef.current = true;
      const amountTarget = amountUSD * rate;
      addTransaction({
        id: `${Date.now()}-${currency}`,
        currency,
        amountUSD,
        rate,
        amountTarget,
        status: 'Completed',
        createdAt: Date.now(),
      });
    }
  }, [status, addTransaction, amountUSD, rate, currency]);

  return (
    <View className="flex-1 bg-slate-50 p-4">
      <View className="bg-white p-6 rounded-xl border border-slate-200 items-center">
        <Text className="text-lg text-slate-500 mb-2">Estado de la transacción</Text>
        <Text className="text-2xl font-bold text-slate-800 mb-4">{status}</Text>
        {status === 'Processing' ? (
          <ActivityIndicator size="large" color="#2563eb" />
        ) : (
          <View className="items-center">
            <Text className="text-slate-600 mb-1">Enviado</Text>
            <Text className="text-xl font-semibold text-slate-800">{formatCurrency(amountUSD, 'USD')}</Text>
            <Text className="text-slate-600 mt-2">Recibido</Text>
            <Text className="text-xl font-semibold text-slate-800">{formatCurrency(amountUSD * rate, currency)}</Text>
          </View>
        )}
      </View>

      {status === 'Completed' ? (
        <View className="mt-6 gap-3">
          <Button title="Ver transacciones" onPress={() => navigation.navigate('Transactions')} />
          <Button title="Volver a tasas" variant="secondary" onPress={() => navigation.navigate('Rates')} />
        </View>
      ) : null}
    </View>
  );
}
