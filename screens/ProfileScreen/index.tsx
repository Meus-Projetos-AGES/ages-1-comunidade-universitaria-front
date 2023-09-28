import { View } from 'react-native'
import { ButtonComponent } from '../../components/ButtonComponent'
import { useContext } from 'react'
import { AuthContext } from '../../contexts/AuthContext'

export function ProfileScreen() {
    const { loading, signOut } = useContext(AuthContext)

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
