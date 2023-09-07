import { useCallback } from 'react'
import { PaperProvider } from 'react-native-paper'

// Expo
import { useFonts } from 'expo-font'
import * as SplashScreen from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'

import { SafeAreaView } from 'react-native-safe-area-context'
import Routes from './routes'
import { theme } from './theme'

export default function App() {
    const [fontsLoaded, fontError] = useFonts({
        'sora-regular': require('./assets/fonts/Sora-Regular.ttf'),
        'sora-medium': require('./assets/fonts/Sora-Medium.ttf'),
        'sora-semibold': require('./assets/fonts/Sora-SemiBold.ttf'),
        'sora-bold': require('./assets/fonts/Sora-Bold.ttf'),
    })

    const onLayoutRootView = useCallback(async () => {
        if (fontsLoaded || fontError) {
            await SplashScreen.hideAsync()
        }
    }, [fontsLoaded, fontError])

    if (!fontsLoaded && !fontError) {
        return null
    }

    return (
        <PaperProvider theme={theme}>
                <StatusBar
                    style="dark"
                    translucent={false}
                    backgroundColor="transparent"
                />
                <SafeAreaView
                    style={{flex: 1, justifyContent: 'center' }}
                    onLayout={onLayoutRootView}
                >
                    <Routes />
                </SafeAreaView>
        </PaperProvider>
    )
}
