import React, { useEffect } from 'react';
import { PaperProvider, MD3LightTheme as DefaultTheme} from 'react-native-paper';
import {useFonts} from 'expo-font'
import * as SplashScreen from 'expo-splash-screen';

// Componentes
import Home from './screens/home';


// Tema default
const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: '#0054F7',
      secondary: '#FFFFFF',
    },
  };

export default function App() {
    const [fontsLoaded] = useFonts({
        'sora-regular': require('./assets/fonts/Sora-Regular.ttf'),
        'sora-bold': require('./assets/fonts/Sora-Bold.ttf'),
    })

    // Carrega fontes customizadas
    useEffect(() => {
        async function prepare() {
            await SplashScreen.preventAutoHideAsync();
        }
        prepare()
    }, [])

    if (!fontsLoaded) {
        return undefined
    } else {
        SplashScreen.hideAsync()
    }
    return (
        <PaperProvider theme={theme}>
            <Home />
        </PaperProvider>
    );
}
