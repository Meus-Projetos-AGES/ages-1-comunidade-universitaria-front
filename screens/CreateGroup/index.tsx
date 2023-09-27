import { Controller, useForm } from 'react-hook-form'
import {
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableWithoutFeedback,
    View,
    Text,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { ButtonComponent } from '../../components/ButtonComponent'
import { InputComponent } from '../../components/InputComponent'
import { useState } from 'react'
import { theme } from '../../theme'
import { CheckBoxComponent } from '../../components/CheckBoxComponent'
import { TagComponent } from '../../components/TagComponent'
import { ImagePickerComponent } from '../../components/ImagePickerComponent'
import { Feather } from '@expo/vector-icons'
import { useTheme } from 'react-native-paper'
import { zodResolver } from '@hookform/resolvers/zod'
import { createGroupSchema } from '../../utils/schemas/createGroupSchema'
import { ICreateGroup } from '../../shared/ICreateGroup'
import { postGroup } from '../../services/groups/groupService'
import { Queries, queryClient } from '../../services/query'

export function CreateGroup() {
    const navigation = useNavigation()
    const { colors } = useTheme<typeof theme>()
    const [selectedTags, setTagChecked] = useState([])
    const [tagErrorVisible, setTagErrorVisible] = useState(false)
    const [groupType, setGroupType] = useState('')
    const [groupTypeError, setGroupTypeErrorVisible] = useState(false)
    const [checked, setBoxChecked] = useState([])
    const maxDescriptionLength = 500

    const {
        control,
        setError,
        handleSubmit,
        getValues,
        trigger,
        formState: { errors },
    } = useForm<ICreateGroup>({
        defaultValues: {
            groupImage: '',
            groupName: '',
            groupDescription: '',
            groupCommunity: '',
            groupTags: [],
            groupType
        },
        mode: 'onChange',
        mode: 'onChange',
        reValidateMode: 'onChange',
        resolver: zodResolver(createGroupSchema),
    })

    const createNewGroup = async (data: ICreateGroup) => {
        const groupData = {
            groupImage: null,
            groupName: data.groupName,
            groupDescription: data.groupDescription,
            groupCommunity: data.groupCommunity,
            groupTags: selectedTags as [string, ...string[]],
            groupType: data.groupType,
        }
        addGroup(groupData)
        console.log(getValues())
    }

    //GRUPOS
    const groupsTypes = ['Publico', 'Privado', 'Invisivel']
    const handleGroupCheck = (group: string) => {
        if (checked.includes(group)) {
            const updatedList = checked.filter((item) => item !== group)
            setBoxChecked(updatedList)
            if (groupType === group) {
                setGroupType('')
                setGroupTypeErrorVisible(true)
            } else {
                setGroupTypeErrorVisible(false)
            }
        } else {
            const updatedList = [...checked, group]
            setBoxChecked(updatedList)
            setGroupType(group)
            setError('groupType', null)
            setGroupTypeErrorVisible(false)
        }
        void trigger('groupType')
    }

    // TAGS
    const tagTypes = [
        'Comédia',
        'Estudos',
        'Jogos',
        'Exatas',
        'Esportes',
        'Humanas',
        'Artes',
        'Eventos',
    ]
    const maxSelectedTags = 3
    const handleTagCheck = (tag) => {
        const updatedTags = selectedTags.includes(tag)
            ? selectedTags.filter((selectedTag) => selectedTag !== tag)
            : [...selectedTags, tag]
        if (updatedTags.length === 0) {
            setTagErrorVisible(true)
            setTagChecked(updatedTags)
        } else if (updatedTags.length <= maxSelectedTags) {
            setTagErrorVisible(false)
            const newUpdatedTags = [...updatedTags]
            setTagChecked(newUpdatedTags)
        } else {
            setTagErrorVisible(true)
        }
        trigger('groupTags')
    }

    function dismissKeyboard() {
        Keyboard.dismiss()
    }

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <ScrollView
                style={{ flex: 1, paddingHorizontal: 20, paddingTop: 20 }}
            >
                <KeyboardAvoidingView>
                    <View>
                        <View>
                            <View
                                style={{
                                    backgroundColor: theme.colors.lightBlue,
                                    borderRadius: 20,
                                    height: 200,
                                }}
                            >
                                <ImagePickerComponent label="Foto do Grupo" />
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
                                            onBlur={() => {
                                                void trigger('groupName')
                                            }}
                                        />
                                    )}
                                />
                            </View>
                        </View>
                        <View style={{ paddingTop: 10 }}>
                            <Controller
                                control={control}
                                name="groupDescription"
                                render={({ field: { onChange, value } }) => (
                                    <View>
                                        <InputComponent
                                            placeholder="Descrição"
                                            onChangeText={onChange}
                                            value={value}
                                            multiline={true}
                                            contentStyle={{
                                                color:
                                                    value.length >
                                                    maxDescriptionLength
                                                        ? colors.error
                                                        : colors.gray500,
                                                fontSize: 14,
                                            }}
                                            style={{
                                                height: 100,
                                                fontSize: 14,
                                                paddingVertical: 4,
                                                shadowColor:
                                                    Platform.OS === 'ios'
                                                        ? '#00000033'
                                                        : 'transparent',
                                                shadowOffset: {
                                                    width: 0,
                                                    height: 0,
                                                },
                                                shadowOpacity:
                                                    Platform.OS === 'ios'
                                                        ? 0.6
                                                        : null,
                                                shadowRadius: 2,
                                            }}
                                            errorMessage={
                                                errors.groupDescription?.message
                                            }
                                            onChange={() => {
                                                void trigger('groupDescription')
                                            }}
                                        />
                                        <Text
                                            style={{
                                                position: 'absolute',
                                                top: 90,
                                                right: 5,
                                                color:
                                                    value.length >
                                                    maxDescriptionLength
                                                        ? colors.error
                                                        : '#B5B5B5',
                                            }}
                                        >
                                            {value.length}/
                                            {maxDescriptionLength}
                                        </Text>
                                    </View>
                                )}
                            />
                        </View>
                        <View style={{ paddingTop: 10 }}>
                            <Controller
                                control={control}
                                name="groupCommunity"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Comunidade acadêmica"
                                        onChangeText={onChange}
                                        value={value}
                                        onBlur={() => {
                                            void trigger('groupCommunity')
                                        }}
                                        errorMessage={
                                            errors.groupCommunity?.message
                                        }
                                    />
                                )}
                            />
                        </View>
                        <Controller
                            control={control}
                            name="groupType"
                            render={() => (
                                <View>
                                    <Text
                                        style={{
                                            fontFamily: 'sora-bold',
                                            fontSize: 14,
                                            color: theme.colors.gray600,
                                            paddingTop: 15,
                                        }}
                                    >
                                        Selecione o tipo de grupo:
                                    </Text>
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                            }}
                                        >
                                            {groupsTypes.map((group, index) => (
                                                <View key={index}>
                                                    <CheckBoxComponent
                                                        label={group}
                                                        onPress={() => {
                                                            handleGroupCheck(
                                                                group,
                                                            )
                                                        }}
                                                        checked={
                                                            groupType === group
                                                        }
                                                        customCheckBoxStyles={{
                                                            flexDirection:
                                                                'row',
                                                            alignItems:
                                                                'center',
                                                            paddingRight: 10,
                                                        }}
                                                    />
                                                </View>
                                            ))}
                                        </View>
                                        {setGroupTypeErrorVisible &&
                                            groupTypeError && (
                                                <View
                                                    style={{
                                                        flexDirection: 'row',
                                                        opacity:
                                                            errors.groupType
                                                                ? 1
                                                                : 0,
                                                        paddingRight: 10,
                                                    }}
                                                >
                                                    <Feather
                                                        name="alert-circle"
                                                        size={14}
                                                        color={colors.error}
                                                    />
                                                    <Text
                                                        style={{
                                                            color: colors.error,
                                                            fontSize: 14,
                                                            paddingLeft: 5,
                                                        }}
                                                    >
                                                        {
                                                            errors.groupType
                                                                ?.message
                                                        }
                                                    </Text>
                                                </View>
                                            )}
                                    </View>
                                </View>
                            )}
                        />
                        <Controller
                            control={control}
                            name="groupTags"
                            render={() => (
                                <>
                                    <Text
                                        style={{
                                            fontFamily: 'sora-bold',
                                            fontSize: 14,
                                            color: theme.colors.gray600,
                                            paddingTop: 15,
                                        }}
                                    >
                                        Tags que combinam com seu grupo:
                                    </Text>
                                    <View
                                        style={{
                                            paddingTop: 20,
                                            flexWrap: 'wrap',
                                            flexDirection: 'row',
                                            gap: 10,
                                        }}
                                    >
                                        {tagTypes.map((tag, index) => (
                                            <TagComponent
                                                key={index}
                                                content={
                                                    selectedTags.includes(tag)
                                                        ? tag
                                                        : tag
                                                }
                                                onPress={() => {
                                                    handleTagCheck(tag)
                                                }}
                                                isSelected={selectedTags.includes(
                                                    tag,
                                                )}
                                            />
                                        ))}
                                    </View>
                                    {tagErrorVisible && (
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                opacity: errors.groupTags
                                                    ? 1
                                                    : 0,
                                                top: 10,
                                            }}
                                        >
                                            <Feather
                                                name="alert-circle"
                                                size={14}
                                                color={colors.error}
                                            />
                                            <Text
                                                style={{
                                                    color: colors.error,
                                                    fontSize: 14,
                                                    paddingLeft: 5,
                                                }}
                                            >
                                                {errors.groupTags?.message}
                                            </Text>
                                        </View>
                                    )}
                                </>
                            )}
                        />
                        <View style={{ paddingTop: 30 }}>
                            <ButtonComponent
                                content="Criar grupo"
                                onPress={handleSubmit(async () => {
                                    const data = getValues()
                                    await postGroup(data)
                                    await queryClient.invalidateQueries(
                                        Queries.GET_GROUPS,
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
