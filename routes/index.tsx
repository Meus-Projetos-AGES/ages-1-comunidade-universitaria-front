import { NavigationContainer } from '@react-navigation/native'
import { useAuth } from '../hooks/useAuth'
import { theme } from '../theme'
import AppRoutes from './AppRoutes'
import AuthRoutes from './AuthRoutes'

export default function Routes() {
    const { signed } = useAuth()

    return (
        <NavigationContainer theme={theme}>
            {signed ? <AppRoutes /> : <AuthRoutes />}
        </NavigationContainer>
    )
}
