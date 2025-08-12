# expo-cashela

App móvil (Expo + React Native + TypeScript) para visualizar tasas de cambio, simular envíos de dinero y listar transacciones, usando Axios, Zustand y Tailwind (nativewind).

## Tecnologías
- Expo + React Native + TypeScript
- React Navigation (native stack)
- Axios para API
- Zustand para estado global (con persistencia AsyncStorage)
- Tailwind con nativewind para estilos

## Cómo correr
```bash
npm install
npm start
```
- Escanea el QR con Expo Go (iOS/Android) o presiona `i`/`a`/`w` para iOS/Android/Web.

## API
- URL: `https://api.exchangerate.host/live?base=USD`
- Cliente Axios centralizado en `src/api/client.ts` con interceptores y timeout.
- Servicio de tasas: `src/api/rates.api.ts` (`getLatestRates(base)`)

## Estructura
```
src/
  api/
    client.ts
    rates.api.ts
  components/
    Button.tsx
    Loader.tsx
    ErrorView.tsx
    EmptyState.tsx
  navigation/
    AppNavigator.tsx
    types.ts
  screens/
    RatesScreen.tsx
    SendMoneyScreen.tsx
    StatusScreen.tsx
    TransactionsScreen.tsx
  store/
    transactions.ts
  utils/
    formatters.ts
```

## Flujos
1) Tasas de Cambio (Rates)
   - Fetch con Axios a la API, listado de tasas contra USD.
   - Pull to refresh, manejo de carga/errores.
2) Enviar Dinero (SendMoney)
   - Selección previa de moneda, ingreso de monto en USD.
   - Cálculo en vivo del monto destino basado en la tasa.
3) Estado de Transacción (Status)
   - Muestra "Processing" y tras 3s cambia a "Completed".
   - Al completar, se guarda la transacción en el store (Zustand persistido).
4) Transacciones (Transactions)
   - Lista de transacciones con monto USD → monto destino, moneda y estado.

## Buenas prácticas aplicadas
- Arquitectura por capas (api/store/screens/components/utils).
- Axios con instancia única, interceptores y manejo de errores.
- Zustand con middlewares (persist + devtools), acciones puras.
- Estados de request (loading/error) con componentes reutilizables.
- Estilos con Tailwind (nativewind) y componentes UI pequeños (Button, Loader...).
- TypeScript estricto y navegación tipada.
- EAS Build para construcción de apps.

Debes crear un archivo .env con la siguiente variable:

EXPO_PUBLIC_EXCHANGE_API_KEY=your_api_key


