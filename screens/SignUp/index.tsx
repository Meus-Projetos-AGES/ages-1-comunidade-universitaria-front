import { View, Text } from 'react-native';
import { styles } from './styles';
import { TextInput } from 'react-native-paper';
import { theme } from '../../theme';
import { useNavigation } from '@react-navigation/native';
import { ButtonComponent } from '../../components/ButtonComponent';

export default function SignUp() {

    const navigation = useNavigation();

    return <>
    <View>
        <Text style={styles.teste}>Criar Conta</Text>
    </View>
    </>

}