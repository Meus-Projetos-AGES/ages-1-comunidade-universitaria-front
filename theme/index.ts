import {
  DefaultTheme as defaultNavigationTheme,
  Theme,
} from '@react-navigation/native'
import { Platform } from 'react-native'
import {
  configureFonts,
  MD3LightTheme as DefaultTheme,
} from 'react-native-paper'

const fontConfig = {
  fontFamily: Platform.select({
    web: 'sora-regular',
    ios: 'sora-regular',
    android: 'sora-regular',
    default: 'sora-regular',
  }),
}

const customColors = {
  lightBlue: '#d5e3fe',
  gray200: '#ddd',
  gray300: '#b5b5b5',
  gray400: '#a1a1aa',
  gray500: '#71717a',
  gray600: '#52525b',
  gray700: '#3f3f46',
  gray800: '#27272a',
  background: '#fff',
}

export const navigationTheme: Theme = {
  ...defaultNavigationTheme,
  colors: {
    ...defaultNavigationTheme.colors,
    background: '#fff',
    border: '#fff',
  },
}

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    ...customColors,
    primary: '#0054f7',
    secondary: '#fff',
  },
  fonts: configureFonts({ config: fontConfig }),
}
