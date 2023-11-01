import { useContext } from 'react'
import { SafeAreaView, StatusBar } from 'react-native'
import { AuthContext } from '../contexts/AuthContext'
import AppRoutes from './AppRoutes'
import AuthRoutes from './AuthRoutes'
import SignUpRoutes from './SignUpRoutes'

export default function Routes() {
  const { signed, userData } = useContext(AuthContext)

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar
        animated={true}
        barStyle="dark-content"
        backgroundColor="transparent"
      />
      {signed && userData.tags?.length === 0 ? (
        <SignUpRoutes />
      ) : signed && userData.tags?.length > 0 ? (
        <AppRoutes />
      ) : (
        <AuthRoutes />
      )}
    </SafeAreaView>
  )
}
