import { View, Text } from 'react-native'
import { Avatar } from 'react-native-paper'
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
                alignContent: 'center',
                paddingHorizontal: 20,
                paddingTop: 30,
            }}
        >
            <View //Foto de perfil
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap:10,
                }}
            >
            <Avatar.Image size={84} source={require('../../assets/logo.png')} 
                style={{
                    //Adicionar estilo para a borda do avatar
                }}
            />
                <View style={{alignContent: 'center', alignItems: 'center'}}>
                    <Text style={{fontFamily: 'sora-semibold', fontSize: 16, color: gray600}}>João Dias</Text>
                    <Text style={{fontFamily: 'sora-semibold', fontSize: 14,color: gray400}}>@joao.dias</Text>
                </View>
            </View>
            <View style={{paddingVertical: 20, gap: 30}}>
                <Text style={{fontFamily: 'sora-semibold', fontSize: 13, color: gray500}}>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</Text>
            </View>
            <View style={{paddingHorizontal: 10, flexDirection: 'row', justifyContent: 'space-between'}}>
                <View>
                    <Text style={{textAlign: 'center', fontFamily: 'sora-bold'}}>14</Text>
                    <Text style={{textAlign: 'center', fontFamily: 'sora-bold'}}>Publicações</Text>
                </View>
                <View>
                    <Text style={{textAlign: 'center', fontFamily: 'sora-bold'}}>234</Text>
                    <Text style={{textAlign: 'center', fontFamily: 'sora-bold'}}>Seguidores</Text>
                </View>
                <View>
                    <Text style={{textAlign: 'center', fontFamily: 'sora-bold'}}>203</Text>
                    <Text style={{textAlign: 'center', fontFamily: 'sora-bold'}}>Seguindo</Text>
                </View>  
            </View>
            <View> 
                <View style={{paddingTop: 10, paddingBottom: 10}}>
                    <ButtonComponent
                        isLoading={loading}
                        content="Informações da conta"
                        onPress={handleSignOut}
                        customButtonStyles={{
                            borderRadius: 0,
                            backgroundColor: 'white',
                            borderWidth: 0,
                            alignItems: 'flex-start',
                        }}
                        customTextStyles={{
                            fontFamily: 'sora-bold',
                            color: 'black',
                            fontSize: 12,
                            
                        }}
                    />
                </View>
                <View style={{paddingBottom: 80}}>
                    <ButtonComponent
                        isLoading={loading}
                        content="Configurações"
                        onPress={handleSignOut}
                        customButtonStyles={{
                            borderRadius: 0,
                            backgroundColor: 'white',
                            borderWidth: 0,
                            alignItems: 'flex-start',
                        }}
                        customTextStyles={{
                            fontFamily: 'sora-bold',
                            color: 'black',
                            fontSize: 12,
                            textAlign: 'left',
                        }}
                    />
                </View>
                <View style={{}}>
                    <ButtonComponent
                        isLoading={loading}
                        content="Sair"
                        onPress={handleSignOut}
                        customButtonStyles={{
                            borderRadius: 0,
                            backgroundColor: 'white',
                            borderWidth: 0,
                            alignItems: 'flex-start',
                        }}
                        customTextStyles={{
                            fontFamily: 'sora-bold',
                            color: 'black',
                            fontSize: 12,
                            textAlign: 'left',
                        }}
                    />
                </View>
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
