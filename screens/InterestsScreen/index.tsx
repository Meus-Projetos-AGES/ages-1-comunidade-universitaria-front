import { Text, View } from 'react-native'
import { TextInput } from 'react-native-paper'
import { ButtonComponent } from '../../components/ButtonComponent'
import { styles } from './styles'
import React from 'react'

export default function InterestScreen(){
    const {
        interestContainer,
        interestFormContainer,
        interestTitle,
        interestSubtitle,
        interestField,
    } = styles

    return (
        <View style={interestContainer}>
            <View style={interestFormContainer}>
                <Text style={interestTitle}>Selecione seus interesses</Text>
                <Text style={interestSubtitle}>Obtenha recomendações mais interessantes</Text>
            </View>
            <View style={{ paddingBottom: 40, paddingHorizontal: 30 }}>
                <ButtonComponent
                    content='Começar'
                    onPress={() => { }}
                />
            </View>
        </View>    
        
        )
}