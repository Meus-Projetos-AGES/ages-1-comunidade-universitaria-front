import React from 'react'
import { View } from 'react-native'
import { ButtonComponent } from '../../components/ButtonComponent'
import { useAuth } from '../../hooks/useAuth'

export function HomeScreen() {
    const { loading, signOut } = useAuth()

    async function handleSignOut() {
        await signOut()
    }

    return (
        <View
            style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 30,
            }}
        >
            <ButtonComponent
                isLoading={loading}
                content="Sair"
                onPress={handleSignOut}
            />
        </View>
    )
}
