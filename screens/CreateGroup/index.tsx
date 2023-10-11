import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigation } from '@react-navigation/native'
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
import { ButtonComponent } from '../../components/ButtonComponent'
import { ImageComponent } from '../../components/ImageComponent'
import { InputComponent } from '../../components/InputComponent'
import { postGroup } from '../../services/groups/groupService'
import { Queries, queryClient } from '../../services/query'
import { ICreateGroup } from '../../shared/ICreateGroup'
import { theme } from '../../theme'
import { createGroupSchema } from '../../utils/schemas/createGroupSchema'
import { GroupType } from './components/GroupType'
import { Tags } from './components/Tags'

export function CreateGroup() {
    const navigation = useNavigation()
    // const { colors } = useTheme<typeof theme>()
    // const [selectedTags, setSelectedTags] = useState([])
    // const [tagErrorVisible, setTagErrorVisible] = useState(false)
    // const [groupType, setGroupType] = useState('')
    // const [groupTypeError, setGroupTypeErrorVisible] = useState(false)
    // const [checked, setBoxChecked] = useState([])
    const maxDescriptionLength = 500

    const {
        control,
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
            groupType: '',
        },
        mode: 'onChange',
        reValidateMode: 'onChange',
        resolver: zodResolver(createGroupSchema),
    })

    // const createNewGroup = () => {
    // const groupData = {
    //     groupImage: null,
    //     groupName: data.groupName,
    //     groupDescription: data.groupDescription,
    //     groupCommunity: data.groupCommunity,
    //     groupTags: selectedTags as [string, ...string[]],
    //     groupType: data.groupType,
    // }
    // addGroup(groupData)
    // console.log(getValues())
    // }

    //GRUPOS
    // const groupsTypes = ['Publico', 'Privado', 'Invisivel']
    // const handleGroupCheck = (group: string) => {
    //     if (checked.includes(group)) {
    //         const updatedList = checked.filter((item) => item !== group)
    //         setBoxChecked(updatedList)
    //         if (groupType === group) {
    //             setGroupType('')
    //             setGroupTypeErrorVisible(true)
    //         } else {
    //             setGroupTypeErrorVisible(false)
    //         }
    //     } else {
    //         const updatedList = [...checked, group]
    //         setBoxChecked(updatedList)
    //         setGroupType(group)
    //         setError('groupType', null)
    //         setGroupTypeErrorVisible(false)
    //     }
    //     void trigger('groupType')
    // }

    // TAGS
    // const tagTypes = [
    //     'Comédia',
    //     'Estudos',
    //     'Jogos',
    //     'Exatas',
    //     'Esportes',
    //     'Humanas',
    //     'Artes',
    //     'Eventos',
    // ]
    // const maxSelectedTags = 3
    // const handleTagCheck = (tag) => {
    //     const updatedTags = selectedTags.includes(tag)
    //         ? selectedTags.filter((selectedTag) => selectedTag !== tag)
    //         : [...selectedTags, tag]
    //     if (updatedTags.length === 0) {
    //         setTagErrorVisible(true)
    //         setSelectedTags(updatedTags)
    //     } else if (updatedTags.length <= maxSelectedTags) {
    //         setTagErrorVisible(false)
    //         const newUpdatedTags = [...updatedTags]
    //         setSelectedTags(newUpdatedTags)
    //     } else {
    //         setTagErrorVisible(true)
    //     }
    //     void trigger('groupTags')
    // }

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
                                <ImageComponent label="Foto do Grupo" />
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
                                                        ? theme.colors.error
                                                        : theme.colors.gray500,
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
                                                        ? theme.colors.error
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
                            render={() => <GroupType />}
                        />
                        <Controller
                            control={control}
                            name="groupTags"
                            render={() => <Tags />}
                        />
                        <View style={{ paddingTop: 30 }}>
                            <ButtonComponent
                                content="Criar grupo"
                                onPress={handleSubmit(async () => {
                                    const data = getValues()
                                    await postGroup(data)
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
