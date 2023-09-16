import { Controller, useForm } from 'react-hook-form'
import {
    Keyboard,
    KeyboardAvoidingView,
    ScrollView,
    TouchableWithoutFeedback,
    View,
    Image,
} from 'react-native'
import { ButtonComponent } from '../../components/ButtonComponent'
import { InputComponent } from '../../components/InputComponent'
import { ICreateGroup } from '../../shared/ICreateGroup'
import { styles } from './style'

export function CreateGroup() {
    const {
        control,
        getValues,
        handleSubmit,
        formState: { errors },
        // eslint-disable-next-line react-hooks/rules-of-hooks
    } = useForm<ICreateGroup>({
        defaultValues: {
            groupName: '',
            description: '',
            community: '',
            tags: '',
        },
    })

    function dismissKeyboard() {
        Keyboard.dismiss()
    }

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <ScrollView style={styles.container}>
                <KeyboardAvoidingView>
                    <View>
                        <View>
                            <View>
                                <Image
                                    source={require('../../assets/imageEventDetails.png')}
                                    style={{
                                        width: '100%',
                                        height: 200,
                                        borderRadius: 20,
                                        paddingVertical: 20,
                                    }}
                                />
                            </View>
                            <View style={{ paddingTop: 20 }}>
                                <Controller
                                    control={control}
                                    name="groupName"
                                    render={({
                                        field: { onChange, value },
                                    }) => (
                                        <InputComponent
                                            placeholder="Nome do grupo"
                                            onChangeText={onChange}
                                            value={value}
                                            errorMessage={
                                                errors.groupName?.message
                                            }
                                        />
                                    )}
                                />
                            </View>
                        </View>
                        <View>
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
                                    />
                                )}
                            />
                        </View>
                        <View>
                            <Controller
                                control={control}
                                name="community"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Comunidade acadêmica"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={errors.community?.message}
                                    />
                                )}
                            />
                        </View>
                        <View>
                            <Controller
                                control={control}
                                name="tags"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Procurar tags"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={errors.tags?.message}
                                    />
                                )}
                            />
                        </View>
                    </View>
                    <View style={{ paddingTop: 30 }}>
                        <ButtonComponent
                            content="Criar grupo"
                            // eslint-disable-next-line @typescript-eslint/no-misused-promises
                            onPress={handleSubmit(getValues)}
                        />
                    </View>
                </KeyboardAvoidingView>
            </ScrollView>
        </TouchableWithoutFeedback>
    )
}
