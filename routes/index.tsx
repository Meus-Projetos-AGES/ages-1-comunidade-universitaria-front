import { useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { NavigationContainer } from '@react-navigation/native'
import { navigationTheme } from '../theme'
import AppRoutes from './AppRoutes'
import AuthRoutes from './AuthRoutes'

export default function Routes() {
    const signed = true

    return signed ? <AppRoutes /> : <AuthRoutes />
}
