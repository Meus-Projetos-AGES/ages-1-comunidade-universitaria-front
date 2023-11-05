import { View } from 'react-native'
import { PaperProvider } from 'react-native-paper'

import { useFonts } from 'expo-font'

import { NavigationContainer } from '@react-navigation/native'
import { AuthProvider } from './contexts/AuthContext'
import Routes from './routes'
import { navigationTheme, theme } from './theme'

// React Query
import { QueryClientProvider } from 'react-query'
import { queryClient } from './services/query'

// Splash Screen
import * as SplashScreen from 'expo-splash-screen'

void SplashScreen.preventAutoHideAsync()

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
    <QueryClientProvider client={queryClient}>
      <AuthProvider
        callbackStorageVisited={async () => {
          await SplashScreen.hideAsync()
        }}
      >
        <NavigationContainer theme={navigationTheme}>
          <PaperProvider theme={theme}>
            <Routes />
          </PaperProvider>
        </NavigationContainer>
      </AuthProvider>
    </QueryClientProvider>
  )
}
