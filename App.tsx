import React, { useCallback } from 'react';
import { View } from 'react-native';
import {
    PaperProvider,
    MD3LightTheme as DefaultTheme
} from 'react-native-paper';

// Expo
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

// Navegação
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Componentes
import Home from './screens/home';
import Groups from './screens/groups';

// Tema default
const theme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        primary: '#0054F7',
        secondary: '#FFFFFF'
    }
};

export default function App() {
    const [fontsLoaded, fontError] = useFonts({
        'sora-regular': require('./assets/fonts/Sora-Regular.ttf'),
        'sora-bold': require('./assets/fonts/Sora-Bold.ttf')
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
        <PaperProvider theme={theme}>
            <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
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
    );
}
