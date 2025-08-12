import { create } from 'zustand';
import { persist, createJSONStorage, devtools } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type TransactionStatus = 'Processing' | 'Completed';

export type Transaction = {
  id: string;
  currency: string; // Código, p. ej. EUR
  amountUSD: number; // Monto ingresado en USD
  rate: number; // Tasa contra USD
  amountTarget: number; // Monto convertido a la moneda seleccionada
  status: TransactionStatus;
  createdAt: number;
};

export type TransactionsState = {
  transactions: Transaction[];
  addTransaction: (tx: Transaction) => void;
  clearTransactions: () => void;
};

export const useTransactionsStore = create<TransactionsState>()(
  devtools(
    persist(
      (set) => ({
        transactions: [],
        addTransaction: (tx) =>
          set((state) => ({ transactions: [tx, ...state.transactions] })),
        clearTransactions: () => set({ transactions: [] }),
      }),
      {
        name: 'transactions-store',
        storage: createJSONStorage(() => AsyncStorage),
        partialize: (state) => ({ transactions: state.transactions }),
      }
    )
  )
);
