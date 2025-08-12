import React from 'react';
import { Text, View } from 'react-native';
import Button from './Button';

export default function ErrorView({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <View className="flex-1 items-center justify-center p-6">
      <Text className="text-red-600 text-center mb-4">{message}</Text>
      {onRetry ? <Button title="Reintentar" onPress={onRetry} /> : null}
    </View>
  );
}
