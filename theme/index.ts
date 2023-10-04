import { Platform } from 'react-native'
import { MD3LightTheme, MD3Theme, configureFonts } from 'react-native-paper'
import { NavigationTheme } from 'react-native-paper/lib/typescript/types'

const fontConfig = {
    fontFamily: Platform.select({
        web: 'sora-regular',
        ios: 'sora-regular',
        android: 'sora-regular',
        default: 'sora-regular',
    }),
}

export const customColors = {
    primary: '#0054f7',
    secondary: '#fff',
    lightBlue: '#d5e3fe',
    gray400: '#a0aec0',
    gray500: '#585858',
    background: '#fff',
    gray600: '#606060',
    error: 'red',
}

export const theme: MD3Theme = {
    ...MD3LightTheme,
    colors: {
        ...MD3LightTheme.colors,
        primary: '#0054f7',
        secondary: '#fff',
        background: '#fff',
    },
    fonts: configureFonts({ config: fontConfig }),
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
