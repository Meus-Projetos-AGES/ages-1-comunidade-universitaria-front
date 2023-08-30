import React from 'react';
import { View, Text, Image, TouchableOpacity, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { styles } from './styles';
import { Checkbox, TextInput } from 'react-native-paper';
import { theme } from '../../theme';

const Login = ({ navigation }) => {
    const [checked, setChecked] = React.useState(false);

    const onPress = () => {
        setChecked(!checked);
    };
    
    const dismissKeyboard = () => {
        Keyboard.dismiss()};

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <View style={styles.container}>
                <View>
                    <Image
                        source={require('../../assets/box.png')}
                        style={styles.image}
                    />
                </View>

                <View>
                    <TextInput
                        style={styles.input}
                        placeholder="E-mail"
                        placeholderTextColor={'#B5B5B5'}
                        outlineColor="transparent"
                        mode='outlined'
                        outlineStyle={{borderWidth: 1}}
                        theme={{ roundness: 10 }}
                        keyboardType='email-address'
                    />
                    <TextInput
                        style={styles.input}
                        secureTextEntry={true}
                        placeholder="Senha"
                        placeholderTextColor={'#B5B5B5'}
                        outlineColor="transparent"
                        mode='outlined'
                        outlineStyle={{borderWidth: 1}}
                        theme={{ roundness: 10 }}
                    />
                    <TouchableOpacity onPress={onPress}>
                        <View style={styles.passwordRemember}>
                            <Checkbox status={checked ? 'checked' : 'unchecked'} />
                            <Text>Lembrar minha senha</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.loginButton}>
                        <Text style={styles.buttonText}>Entrar</Text>
                    </TouchableOpacity>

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
                    <View style = {styles.cadastrar}>
                        <Text>Não possui uma conta? </Text>
                        <Text onPress={() => navigation.navigate('Home')} style={{color: theme.colors.primary}}>
                            Cadastre-se
                        </Text>
                    </View>
                </View>
            </View>
        </TouchableWithoutFeedback>
    );
};

export default Login;
