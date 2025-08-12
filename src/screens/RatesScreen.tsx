import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, RefreshControl, Text, View } from 'react-native';
import { getLatestRates } from '../api/rates.api';
import Loader from '../components/Loader';
import ErrorView from '../components/ErrorView';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { formatNumber } from '../utils/formatters';


type Props = NativeStackScreenProps<RootStackParamList, 'Rates'>;

export default function RatesScreen({ navigation }: Props) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [rates, setRates] = useState<Record<string, number>>({});
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      const data = await getLatestRates('USD');
      setRates(data.rates || {});
    } catch (e: any) {
      setError(e.message || 'Error al cargar tasas');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const data = useMemo(() => {
    const entries = Object.entries(rates);
    entries.sort(([a], [b]) => a.localeCompare(b));
    return entries.map(([currency, rate]) => ({ currency, rate }));
  }, [rates]);

  if (loading) return <Loader label="Cargando tasas..." />;
  if (error) return <ErrorView message={error} onRetry={load} />;

  return (
    <View className="flex-1 bg-slate-50">
      <View className="px-4 py-3 border-b border-slate-200 bg-white">
        <Text className="text-xl font-semibold text-slate-800">Tasas de cambio (USD base)</Text>
        <Text className="text-slate-500 mt-1">Seleccione una moneda para enviar</Text>
      </View>
      <FlatList
        data={data}
        keyExtractor={(item) => item.currency}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({ item }) => (
          <Pressable
            className="bg-white mx-4 my-2 p-4 rounded-xl border border-slate-200 shadow-sm"
            onPress={() => navigation.navigate('SendMoney', { currency: item.currency, rate: item.rate })}
          >
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-base font-semibold text-slate-800">{item.currency}</Text>
                <Text className="text-slate-500">1 USD = {formatNumber(item.rate)} {item.currency}</Text>
              </View>
              <Text className="text-blue-600 font-semibold">Enviar</Text>
            </View>
          </Pressable>
        )}
        ListFooterComponent={<View className="h-8" />}
      />
      <View className="p-4">
        <Pressable
          onPress={() => navigation.navigate('Transactions')}
          className="bg-slate-800 rounded-xl py-3 items-center"
        >
          <Text className="text-white font-semibold">Ver transacciones</Text>
        </Pressable>
      </View>
    </View>
  );
}
