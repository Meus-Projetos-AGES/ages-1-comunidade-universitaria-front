import { View } from 'react-native'
import { ButtonComponent } from '../../components/ButtonComponent'

export function ProfileScreen() {
    async function handleSignOut() {}

    return (
        <View
            style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 30,
            }}
        >
            <ButtonComponent content="Sair" onPress={handleSignOut} />
        </View>
    )
}
