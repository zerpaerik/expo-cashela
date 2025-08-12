import React from 'react';
import { Text, View } from 'react-native';

export default function EmptyState({ title = 'Sin datos', subtitle }: { title?: string; subtitle?: string }) {
  return (
    <View className="flex-1 items-center justify-center p-8">
      <Text className="text-lg font-semibold text-slate-800">{title}</Text>
      {subtitle ? <Text className="mt-1 text-slate-500 text-center">{subtitle}</Text> : null}
    </View>
  );
}
