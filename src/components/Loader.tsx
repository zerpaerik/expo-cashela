import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

export default function Loader({ label = 'Cargando...' }: { label?: string }) {
  return (
    <View className="flex-1 items-center justify-center p-6">
      <ActivityIndicator size="large" color="#2563eb" />
      <Text className="mt-3 text-slate-600">{label}</Text>
    </View>
  );
}
