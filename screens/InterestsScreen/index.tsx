import { Text, View } from 'react-native'
import { TextInput } from 'react-native-paper'
import { ButtonComponent } from '../../components/ButtonComponent'
import { styles } from './styles'
import React from 'react'

export default function InterestScreen(){
    const {
        interestContainer,
        interestFormContainer,
        interestFormTitle,
        interestField,
    } = styles

    return (
        <View style={interestContainer}>
            <View style={interestFormContainer}>
                <Text style={interestFormTitle}>Obtenha recomendações mais interessantes</Text>
            </View>
            {/*<View>
               Dentro dessa view tem que vir todos os botões (comédia, música, etc)
            </View>*/}
        </View>    
        
        )
}