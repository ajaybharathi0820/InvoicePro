import { DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#1976d2', // Blue color for company name
    accent: '#2196f3',
    background: '#ffffff',
    surface: '#f5f5f5',
    text: '#000000',
    placeholder: '#666666',
    border: '#cccccc',
  },
  fonts: {
    ...DefaultTheme.fonts,
    medium: {
      fontFamily: 'System',
      fontWeight: '500',
    },
    bold: {
      fontFamily: 'System',
      fontWeight: 'bold',
    },
  },
};
