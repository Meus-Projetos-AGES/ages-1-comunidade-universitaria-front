import React from 'react'
import {
    StyleSheet,
    View,
    Text,
    Keyboard,
    TouchableWithoutFeedback,
    TouchableOpacity,
} from 'react-native'
import { globalStyles } from '../../styles/global'
import { Controller, useForm } from 'react-hook-form'
import { TextInput } from 'react-native-paper'
import { buttonComponentStyles } from '../../components/ButtonComponent/styles'
import { cadastroEventoSchema } from '../../utils/schemas/cadastroEventoSchema'
import { CadastroEvento } from '../../shared/CadastroEvento'
import { styles } from './style'
import { ButtonComponent } from '../../components/ButtonComponent'
import { InputComponent } from '../../components/InputComponent'
import { Checkbox } from 'react-native-paper'

export default function Cadastro_evento() {
    const {
        control,
        getValues,
        handleSubmit,
        formState: { errors },
    } = useForm<CadastroEvento>({
        defaultValues: {
            eventName: '',
            adress: '',
            date: '',
            time: '',
            description: '',
            price: '',
            tags: '',
            spot: '',
        },
    })

    const {
        cadastroEventoContainer,
        cadastroEventoFormContainer,
        cadastroEventoFormTitle,
        cadastroEventoForm,
        cadastroEventoField,
    } = styles

    function dismissKeyboard() {
        Keyboard.dismiss()
    }

    function setIsChecked(arg0: boolean) {
        throw new Error('Function not implemented.')
    }

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <View style={cadastroEventoContainer}>
                <View style={cadastroEventoFormContainer}>
                    <Text style={cadastroEventoFormTitle}></Text>
                    <View style={cadastroEventoForm}>
                        <View style={cadastroEventoField}>
                            <Controller
                                control={control}
                                name="eventName"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Nome do evento"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={errors.eventName?.message}
                                        style={{ height: 50, top: -50 }}
                                    />
                                )}
                            />
                        </View>
                        <View style={cadastroEventoField}>
                            <Controller
                                control={control}
                                name="adress"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Endereço"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={errors.adress?.message}
                                        style={{ top: -40 }}
                                    />
                                )}
                            />
                        </View>
                        <View style={cadastroEventoField}>
                            <Controller
                                control={control}
                                name="date"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Data"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={errors.date?.message}
                                        style={{
                                            width: 160,
                                            position: 'absolute',
                                            top: -30,
                                        }}
                                    />
                                )}
                            />
                        </View>
                        <View style={cadastroEventoField}>
                            <Controller
                                control={control}
                                name="time"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Horário"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={errors.time?.message}
                                        style={{
                                            width: 155,
                                            left: 175,
                                            top: -36,
                                        }}
                                    />
                                )}
                            />
                        </View>
                        <View style={cadastroEventoField}>
                            <Controller
                                control={control}
                                name="description"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Descrição"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={
                                            errors.description?.message
                                        }
                                        style={{ height: 110, top: -30 }}
                                    />
                                )}
                            />
                        </View>
                        <View style={cadastroEventoField}>
                            <Controller
                                control={control}
                                name="price"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Preço"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={errors.price?.message}
                                        style={{ top: 70 }}
                                    />
                                )}
                            />
                        </View>
                        <View style={cadastroEventoField}>
                            <Controller
                                control={control}
                                name="tags"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Tags #"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={errors.tags?.message}
                                        style={{ top: 75 }}
                                    />
                                )}
                            />
                        </View>
                        <View style={cadastroEventoField}>
                            <Controller
                                control={control}
                                name="spot"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Lugar"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={errors.spot?.message}
                                        style={{ top: -155 }}
                                    />
                                )}
                            />
                        </View>
                        <View style={{ paddingTop: 30 }}>
                            <ButtonComponent
                                content="Concluir"
                                onPress={handleSubmit(getValues)}
                            />
                        </View>
                        <Checkbox.Item
                            label="Grátis"
                            status="checked"
                            style={{
                                width: 4,
                                height: 20,
                                borderWidth: 1,
                                top: -240,
                                borderColor: 'blue',
                            }}
                        />
                    </View>
                </View>
            </View>
        </TouchableWithoutFeedback>
    )
}
