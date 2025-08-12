import React, { useMemo } from 'react';
import { FlatList, Text, View } from 'react-native';
import { useTransactionsStore } from '../store/transactions';
import EmptyState from '../components/EmptyState';
import { formatCurrency } from '../utils/formatters';

export default function TransactionsScreen() {
  const transactions = useTransactionsStore((s) => s.transactions);

  const data = useMemo(() => transactions, [transactions]);

  if (!data.length) {
    return <EmptyState title="Sin transacciones" subtitle="Aún no has completado envíos." />;
  }

  return (
    <View className="flex-1 bg-slate-50">
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="bg-white mx-4 my-2 p-4 rounded-xl border border-slate-200">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-slate-500">{new Date(item.createdAt).toLocaleString()}</Text>
                <Text className="text-lg font-semibold text-slate-800 mt-1">
                  {formatCurrency(item.amountUSD, 'USD')} → {formatCurrency(item.amountTarget, item.currency)}
                </Text>
              </View>
              <View className={`px-2 py-1 rounded-full ${item.status === 'Completed' ? 'bg-green-100' : 'bg-yellow-100'}`}>
                <Text className={`${item.status === 'Completed' ? 'text-green-700' : 'text-yellow-700'}`}>{item.status}</Text>
              </View>
            </View>
          </View>
        )}
        ListFooterComponent={<View className="h-8" />}
      />
    </View>
  );
}
