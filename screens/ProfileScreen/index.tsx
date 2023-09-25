import { View, Text } from 'react-native'
import { ButtonComponent } from '../../components/ButtonComponent'
import { useAuth } from '../../hooks/useAuth'
import { theme } from '../../theme'

export function ProfileScreen() {
    const { loading, signOut } = useAuth()

    async function handleSignOut() {
        await signOut()
    }

    const {
        colors: { primary, secondary, gray400, gray500, gray600 },
    } = theme
    

    return (
        <View 
            style={{
                flex: 1,
                alignItens: 'center', 
                textAlign: 'center',
                paddingHorizontal: 20,
                paddingTop: 30
            }}
        >
            <View //Foto de perfil
                style={{
                    flexDirection: 'row',
                }}
            >
            <Text
                style={{
                    paddingHorizontal: 10,
                }}
            >Foto de perfil</Text>
                <View>
                    <Text style={{fontFamily: 'sora-semibold', fontSize: 16, color: gray600}}>João Dias</Text>
                    <Text style={{fontFamily: 'sora-semibold', fontSize: 14,color: gray400}}>@joao.dias</Text>
                </View>
            </View>
            <View style={{paddingVertical: 20, }}>
                <Text style={{fontFamily: 'sora-semibold', fontSize: 13, color: gray500}}>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</Text>
            </View>
        </View>
        
        //Voltar para a tela de login 
        /* <ButtonComponent
            isLoading={loading}
            content="Sair"
            onPress={handleSignOut}
        /> */
    )
}
