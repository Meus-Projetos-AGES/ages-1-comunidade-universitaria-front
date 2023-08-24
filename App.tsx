import { useCallback } from 'react';
import { View } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

// Expo
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';

// Navegação
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Componentes
import Home from './screens/home';
import Groups from './screens/groups';
import { theme } from './theme';

export default function App() {
    const [fontsLoaded, fontError] = useFonts({
        'sora-regular': require('./assets/fonts/Sora-Regular.ttf'),
        'sora-medium': require('./assets/fonts/Sora-Medium.ttf'),
        'sora-semibold': require('./assets/fonts/Sora-SemiBold.ttf'),
        'sora-bold': require('./assets/fonts/Sora-Bold.ttf'),
    });

    // Carrega fontes customizadas
    const onLayoutRootView = useCallback(async () => {
        if (fontsLoaded || fontError) {
            await SplashScreen.hideAsync();
        }
    }, [fontsLoaded, fontError]);

    if (!fontsLoaded && !fontError) {
        return null;
    }

    const Stack = createNativeStackNavigator();

    return (
        <SafeAreaView style={{ flex: 1}}>
            <PaperProvider theme={theme}>
                <StatusBar
                    style='dark'
                    translucent={false}
                    backgroundColor='transparent'
                />
                <View style={{ flex: 1, justifyContent: 'center' }} onLayout={onLayoutRootView}>
                    <NavigationContainer>
                    <Stack.Navigator>
                        <Stack.Screen
                            name="Home"
                            component={Home}
                            options={{ title: 'Início' }}
                        />
                        <Stack.Screen
                            name="Groups"
                            component={Groups}
                            options={{ title: 'Grupos' }}
                        />
                    </Stack.Navigator>
                </NavigationContainer>
                </View>
            </PaperProvider>
        </SafeAreaView>
    );
}
