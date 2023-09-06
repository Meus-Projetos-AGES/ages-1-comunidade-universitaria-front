//import { useNavigation } from '@react-navigation/native'
import React from 'react'
import {
    Dimensions,
    Image,
    Keyboard,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native'
import { Checkbox, TextInput } from 'react-native-paper'
import { ButtonComponent } from '../../components/ButtonComponent'
import { theme } from '../../theme'
import { styles } from './styles'

const Login = () => {
    const windowWidth = Dimensions.get('window').width
    const [checked, setChecked] = React.useState(false)

    // TODO chamar aqui a navegação
    //const navigation = useNavigation()

    const onPress = () => {
        setChecked(!checked)
    }

    const dismissKeyboard = () => {
        Keyboard.dismiss()
    }

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <View style={styles.container}>
                <View style={styles.imageWrapper}>
                    <Image
                        source={require('../../assets/banner.png')}
                        style={styles.image}
                    />
                </View>

                <View>
                    <TextInput
                        style={styles.input}
                        placeholder="E-mail"
                        placeholderTextColor={'#B5B5B5'}
                        outlineColor="transparent"
                        mode="outlined"
                        outlineStyle={{ borderWidth: 1 }}
                        theme={{ roundness: 10 }}
                        keyboardType="email-address"
                    />
                    <TextInput
                        style={styles.input}
                        secureTextEntry={true}
                        placeholder="Senha"
                        placeholderTextColor={'#B5B5B5'}
                        outlineColor="transparent"
                        mode="outlined"
                        outlineStyle={{ borderWidth: 1 }}
                        theme={{ roundness: 10 }}
                    />
                    <TouchableOpacity onPress={onPress}>
                        <View style={styles.passwordRemember}>
                            <Checkbox
                                status={checked ? 'checked' : 'unchecked'}
                            />
                            <Text>Lembrar minha senha</Text>
                        </View>
                    </TouchableOpacity>
                    <View style={{ gap: 30 }}>
                        <View style={{ paddingHorizontal: 40 }}>
                            <ButtonComponent
                                content="Entrar"
                                onPress={() => console.log('login')} // TODO adicionar aqui navegação após auth
                                mode="contained"
                            />
                        </View>

                        <Text style={styles.or}>ou</Text>

                        <TouchableOpacity>
                            <View style={styles.microsoftInput}>
                                <Image
                                    source={require('../../assets/microsoftLogo.png')}
                                    style={styles.microsoftLogo}
                                />
                                <Text style={styles.microsoftButtonText}>
                                    Entrar com Microsoft
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.registerWrapper}>
                        <Text>Não possui uma conta? </Text>
                        <Text
                            onPress={() => console.log('sign up')} // TODO adicionar aqui navegação para sign up
                            style={{ color: theme.colors.primary }}
                        >
                            Cadastre-se
                        </Text>
                    </View>
                </View>
            </View>
        </TouchableWithoutFeedback>
    )
}

export default Login
