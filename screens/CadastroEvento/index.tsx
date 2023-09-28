import { useNavigation } from '@react-navigation/native'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TouchableWithoutFeedback,
    View,
} from 'react-native'
import { Checkbox } from 'react-native-paper'
import { ButtonComponent } from '../../components/ButtonComponent'
import { InputComponent } from '../../components/InputComponent'
import { postEvent } from '../../services/events/eventService'
import { Queries, queryClient } from '../../services/query'
import { ICadastroEvento } from '../../shared/ICadastroEvento'
import { styles } from './style'

export function CadastroEvento() {
    const navigation = useNavigation()
    const [checked, setChecked] = useState(false)
    const {
        control,
        getValues,
        handleSubmit,
        formState: { errors },
    } = useForm<ICadastroEvento>({
        defaultValues: {
            eventName: '',
            address: '',
            date: '',
            time: '',
            description: '',
            price: '',
            tags: '',
            spot: '',
        },
    })

    const { cadastroEventoContainer, cadastroEventoForm, cadastroEventoField } =
        styles

    function dismissKeyboard() {
        Keyboard.dismiss()
    }

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <KeyboardAvoidingView>
                    <View style={cadastroEventoContainer}>
                        <View style={cadastroEventoForm}>
                            <View style={cadastroEventoField}>
                                <Controller
                                    control={control}
                                    name="eventName"
                                    render={({
                                        field: { onChange, value },
                                    }) => (
                                        <InputComponent
                                            placeholder="Nome do evento"
                                            onChangeText={onChange}
                                            value={value}
                                            errorMessage={
                                                errors.eventName?.message
                                            }
                                        />
                                    )}
                                />
                            </View>
                            <View style={cadastroEventoField}>
                                <Controller
                                    control={control}
                                    name="address"
                                    render={({
                                        field: { onChange, value },
                                    }) => (
                                        <InputComponent
                                            placeholder="Endereço"
                                            onChangeText={onChange}
                                            value={value}
                                            errorMessage={
                                                errors.address?.message
                                            }
                                        />
                                    )}
                                />
                            </View>
                            <View style={{ flexDirection: 'row', gap: 12 }}>
                                <View style={cadastroEventoField}>
                                    <Controller
                                        control={control}
                                        name="date"
                                        render={({
                                            field: { onChange, value },
                                        }) => (
                                            <InputComponent
                                                inputMode="numeric"
                                                placeholder="Data"
                                                onChangeText={onChange}
                                                value={value}
                                                errorMessage={
                                                    errors.date?.message
                                                }
                                            />
                                        )}
                                    />
                                </View>
                                <View style={cadastroEventoField}>
                                    <Controller
                                        control={control}
                                        name="time"
                                        render={({
                                            field: { onChange, value },
                                        }) => (
                                            <InputComponent
                                                inputMode="numeric"
                                                placeholder="Horário"
                                                onChangeText={onChange}
                                                value={value}
                                                errorMessage={
                                                    errors.time?.message
                                                }
                                            />
                                        )}
                                    />
                                </View>
                            </View>
                            <View style={cadastroEventoField}>
                                <Controller
                                    control={control}
                                    name="description"
                                    render={({
                                        field: { onChange, value },
                                    }) => (
                                        <InputComponent
                                            placeholder="Descrição"
                                            onChangeText={onChange}
                                            value={value}
                                            errorMessage={
                                                errors.description?.message
                                            }
                                        />
                                    )}
                                />
                            </View>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    paddingTop: 4,
                                }}
                                onTouchEnd={() => setChecked(!checked)}
                            >
                                {Platform.OS === 'android' ? (
                                    <Checkbox.Android
                                        status={
                                            checked ? 'checked' : 'unchecked'
                                        }
                                    />
                                ) : (
                                    <Checkbox.IOS
                                        status={
                                            checked ? 'checked' : 'unchecked'
                                        }
                                    />
                                )}
                                <Text style={{ fontSize: 14 }}>Grátis</Text>
                            </View>
                            <View style={cadastroEventoField}>
                                <Controller
                                    control={control}
                                    name="price"
                                    render={({
                                        field: { onChange, value },
                                    }) => (
                                        <InputComponent
                                            placeholder="Preço"
                                            onChangeText={onChange}
                                            value={value}
                                            errorMessage={errors.price?.message}
                                        />
                                    )}
                                />
                            </View>
                            <View style={cadastroEventoField}>
                                <Controller
                                    control={control}
                                    name="tags"
                                    render={({
                                        field: { onChange, value },
                                    }) => (
                                        <InputComponent
                                            placeholder="Tags #"
                                            onChangeText={onChange}
                                            value={value}
                                            errorMessage={errors.tags?.message}
                                        />
                                    )}
                                />
                            </View>
                            <View style={cadastroEventoField}>
                                <Controller
                                    control={control}
                                    name="spot"
                                    render={({
                                        field: { onChange, value },
                                    }) => (
                                        <InputComponent
                                            placeholder="Lugar"
                                            onChangeText={onChange}
                                            value={value}
                                            errorMessage={errors.spot?.message}
                                        />
                                    )}
                                />
                            </View>
                        </View>
                        <View style={{ paddingTop: 30 }}>
                            <ButtonComponent
                                content="Concluir"
                                onPress={handleSubmit(async () => {
                                    const data = getValues()
                                    await postEvent(data)
                                    await queryClient.invalidateQueries(
                                        Queries.GET_EVENTS,
                                    )
                                    navigation.goBack()
                                })}
                            />
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </ScrollView>
        </TouchableWithoutFeedback>
    )
}
