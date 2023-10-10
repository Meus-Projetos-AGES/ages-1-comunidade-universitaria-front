import { StatusBar, View } from 'react-native'
import { PaperProvider } from 'react-native-paper'

// Expo
import { useFonts } from 'expo-font'

import { NavigationContainer } from '@react-navigation/native'
import { AuthProvider } from './contexts/AuthContext'
import Routes from './routes'
import { navigationTheme, theme } from './theme'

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

    if (!fontsLoaded && !fontError) {
        return <View />
    }

    return (
        <NavigationContainer theme={navigationTheme}>
            <QueryClientProvider client={queryClient}>
                <AuthProvider>
                    <PaperProvider theme={theme}>
                        <StatusBar
                            barStyle="dark-content"
                            backgroundColor="transparent"
                        />
                        <Routes />
                    </PaperProvider>
                </AuthProvider>
            </QueryClientProvider>
        </NavigationContainer>
    )
}
