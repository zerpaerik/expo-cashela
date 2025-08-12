import React, { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import Button from '../components/Button';
import { formatCurrency, formatNumber } from '../utils/formatters';


type Props = NativeStackScreenProps<RootStackParamList, 'SendMoney'>;

export default function SendMoneyScreen({ route, navigation }: Props) {
  const { currency, rate } = route.params;
  const [amountUSD, setAmountUSD] = useState<string>('');

  const parsed = useMemo(() => {
    const val = parseFloat(amountUSD.replace(/,/g, '.'));
    return isNaN(val) ? 0 : val;
  }, [amountUSD]);

  const converted = useMemo(() => parsed * rate, [parsed, rate]);

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-slate-50"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View className="p-4">
        <View className="bg-white p-4 rounded-xl border border-slate-200 mb-4">
          <Text className="text-slate-500">Moneda destino</Text>
          <Text className="text-xl font-semibold text-slate-800">{currency}</Text>
          <Text className="text-slate-500 mt-1">1 USD = {formatNumber(rate)} {currency}</Text>
        </View>

        <View className="bg-white p-4 rounded-xl border border-slate-200 mb-4">
          <Text className="text-slate-500 mb-2">Monto a enviar (USD)</Text>
          <TextInput
            value={amountUSD}
            onChangeText={setAmountUSD}
            placeholder="0.00"
            keyboardType="decimal-pad"
            className="border border-slate-300 rounded-xl px-4 py-3 text-lg"
          />
          <Text className="text-slate-500 mt-2">
            Recibirás aprox. <Text className="text-slate-800 font-semibold">{formatCurrency(converted, currency)}</Text>
          </Text>
        </View>

        <Button
          title="Continuar"
          onPress={() => navigation.navigate('Status', { currency, rate, amountUSD: parsed })}
          disabled={parsed <= 0}
        />
      </View>
    </KeyboardAvoidingView>
  );
}
