import { Text, View} from 'react-native';
import { styles } from './styles';
import { TextInput } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { ButtonComponent } from '../../components/ButtonComponent';
import { AuthNavigatorRoutesProps } from '../../routes/AuthRoutes';

export default function SignUpScreen() {
    const navigation = useNavigation<AuthNavigatorRoutesProps>();
    const {
        signUpContainer,
        signUpFormContainer,
        signUpFormTitle,
        signUpForm
    } = styles

    return (
        <View style={signUpContainer}>
            <View style={signUpFormContainer}>
                <Text style={signUpFormTitle}>
                    Dados Pessoais
                </Text>
                <View style={signUpForm}>
                    <View>

                    </View>

                    <ButtonComponent
                        content='Avançar'
                        onPress={() => {}}
                    />
                </View>
            </View>
        </View>
    );
}
