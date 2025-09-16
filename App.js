import React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import InvoiceScreen from './screens/InvoiceScreen';
import { theme } from './styles/theme';

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <StatusBar style="auto" />
      <InvoiceScreen />
    </PaperProvider>
  );
}
