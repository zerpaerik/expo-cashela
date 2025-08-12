export type RootStackParamList = {
  Rates: undefined;
  SendMoney: {
    currency: string;
    rate: number;
  };
  Status: {
    currency: string;
    rate: number;
    amountUSD: number;
  };
  Transactions: undefined;
};
