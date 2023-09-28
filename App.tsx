import { useCallback } from 'react'
import { StatusBar } from 'react-native'
import { PaperProvider } from 'react-native-paper'

// Expo
import { useFonts } from 'expo-font'
import * as SplashScreen from 'expo-splash-screen'

import { SafeAreaView } from 'react-native-safe-area-context'
import { AuthProvider } from './contexts/AuthContext'
import Routes from './routes'
import { theme } from './theme'

// React Query
import { QueryClientProvider } from 'react-query'
import { queryClient } from './services/query'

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
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <PaperProvider theme={theme}>
                    <StatusBar
                        barStyle="dark-content"
                        backgroundColor="transparent"
                    />
                    <SafeAreaView
                        style={{ flex: 1 }}
                        onLayout={onLayoutRootView}
                    >
                        <Routes />
                    </SafeAreaView>
                </PaperProvider>
            </AuthProvider>
        </QueryClientProvider>
    )
}
