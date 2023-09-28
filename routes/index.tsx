import { NavigationContainer } from '@react-navigation/native'
import { useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { navigationTheme } from '../theme'
import AppRoutes from './AppRoutes'
import AuthRoutes from './AuthRoutes'

export default function Routes() {
    const { signed } = useContext(AuthContext)

    return (
        <NavigationContainer theme={navigationTheme}>
            {signed ? <AppRoutes /> : <AuthRoutes />}
        </NavigationContainer>
    )
}
