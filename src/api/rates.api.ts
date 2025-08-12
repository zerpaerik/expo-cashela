import client from './client';
import { API_CONFIG } from '../config/api';

export type LiveRatesResponse = {
  success: boolean;
  terms: string;
  privacy: string;
  timestamp: number;
  source: string;
  quotes: Record<string, number>; 
};

export type RatesResponse = {
  base: string;
  rates: Record<string, number>; 
  success: boolean;
  timestamp?: number;
};

export async function getLatestRates(base: string = 'USD'): Promise<RatesResponse> {
  const res = await client.get<LiveRatesResponse>('/live', {
    params: {
      base,
      access_key: API_CONFIG.ACCESS_KEY,
    },
  });

  const data = res.data;

  if (!data.success) {
    throw new Error('Error en la respuesta de la API de tasas de cambio');
  }

  const rates: Record<string, number> = {};
  Object.entries(data.quotes).forEach(([key, value]) => {
    // Remover el prefijo "USD" para obtener solo el código de moneda
    if (key.startsWith('USD')) {
      const currency = key.substring(3); // "USDEUR" -> "EUR"
      rates[currency] = value;
    }
  });

  return {
    base: data.source,
    rates,
    success: data.success,
    timestamp: data.timestamp,
  };
}
