import { Platform } from 'react-native'
import { MD3LightTheme, configureFonts } from 'react-native-paper'

const fontConfig = {
    fontFamily: Platform.select({
        web: 'sora-regular',
        ios: 'sora-regular',
        android: 'sora-regular',
        default: 'sora-regular',
    }),
}

export const theme = {
    ...MD3LightTheme,
    colors: {
        ...MD3LightTheme.colors,
        primary: '#0054f7',
        secondary: '#fff',
        lightBlue: '#d5e3fe',
        gray400: '#a1a1aa',
        gray500: '#71717a',
        gray600: '#52525b',
        gray700: '#3f3f46',
        gray800: '#27272a',
        background: '#fff',
    },
    fonts: configureFonts({ config: fontConfig }),
}
