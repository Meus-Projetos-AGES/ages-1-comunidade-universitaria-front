import { Platform } from 'react-native'
import {
  MD3LightTheme as DefaultTheme,
  configureFonts,
} from 'react-native-paper'
import { NavigationTheme } from 'react-native-paper/lib/typescript/types'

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
  gray400: '#a1a1aa',
  gray500: '#71717a',
  gray600: '#52525b',
  gray700: '#3f3f46',
  gray800: '#27272a',
  background: '#fff',
}

export const navigationTheme: NavigationTheme = {
  dark: false,
  colors: {
    primary: '#0054f7',
    background: '#fff',
    card: '#fff',
    text: '#000',
    border: '#fff',
    notification: '#fff',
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
