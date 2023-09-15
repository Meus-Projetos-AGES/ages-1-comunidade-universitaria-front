import { useCallback } from 'react'
import { Platform, SafeAreaView, StatusBar, View } from 'react-native'
import { PaperProvider } from 'react-native-paper'

import { useFonts } from 'expo-font'
import * as SplashScreen from 'expo-splash-screen'

import { AuthProvider } from './contexts/AuthContext'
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
            <AuthProvider>
                <StatusBar
                    barStyle="dark-content"
                    backgroundColor="transparent"
                />
                {Platform.OS === 'ios' ? (
                    <View style={{ flex: 1, paddingVertical: 20 }}>
                        <Routes />
                    </View>
                ) : (
                    <SafeAreaView
                        style={{ flex: 1 }}
                        onLayout={onLayoutRootView}
                    >
                        <Routes />
                    </SafeAreaView>
                )}
            </AuthProvider>
        </PaperProvider>
    )
}
