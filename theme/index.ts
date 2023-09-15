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
        gray200: '#ddd',
        gray400: '#a0aec0',
        gray500: '#585858',
        gray600: '#606060',
        background: '#fff',
    },
    fonts: configureFonts({ config: fontConfig }),
}
