import { Controller, useForm } from 'react-hook-form'
import {
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
    Text,
} from 'react-native'
import { ButtonComponent } from '../../components/ButtonComponent'
import { InputComponent } from '../../components/InputComponent'
import { ICreateGroup } from '../../shared/ICreateGroup'
import { styles } from './style'
import { useState } from 'react'
import { Button, Image } from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import { IconButton } from 'react-native-paper'
import { theme } from '../../theme'
import { CheckBoxComponent } from '../../components/CheckBoxComponent'
import { TagComponent } from '../../components/TagComponent'

function ImagePickerComponent() {
    const [image, setImage] = useState(null)
    const [showImage, setshowImage] = useState(true)

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
        })
        if (!result.canceled) {
            setImage(result.assets[0].uri)
            setshowImage(false)
        }
    }

    return (
        <TouchableOpacity
            onPress={pickImage}
            style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            {showImage && (
                <>
                    <IconButton
                        icon="download"
                        iconColor={theme.colors.primary}
                    />
                    <Button title="Upload de Imagem" onPress={pickImage} />
                </>
            )}
            {image && (
                <Image
                    source={{ uri: image }}
                    style={{ width: 200, height: 200 }}
                />
            )}
        </TouchableOpacity>
    )
}

export function CreateGroup() {
    const {
        control,
        getValues,
        handleSubmit,
        formState: { errors },
    } = useForm<ICreateGroup>({
        defaultValues: {
            groupName: '',
            description: '',
            community: '',
            tags: '',
            groupType: 'Publico',
        },
    })

    function dismissKeyboard() {
        Keyboard.dismiss()
    }

    //GRUPOS
    const [checked, setBoxChecked] = useState([])
    const groupsTypes = ['Publico', 'Privado', 'Invisivel']
    const handleCheck = (group) => {
        if (checked.includes(group)) {
            const updatedList = []
            setBoxChecked(updatedList)
        } else {
            const updatedList = [group]
            setBoxChecked(updatedList)
        }
    }

    // TAGS
    const [selectedTags, setTagChecked] = useState([])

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
        if (selectedTags.includes(tag)) {
            setTagChecked(
                selectedTags.filter((selectedTag) => selectedTag !== tag),
            )
        } else if (selectedTags.length < maxSelectedTags) {
            setTagChecked([...selectedTags, tag])
        } else {
            const newSelectedTags = [...selectedTags]
            newSelectedTags.pop()
            newSelectedTags.push(tag)
            setTagChecked(newSelectedTags)
        }
    }

    // DESCRIÇÃO
    const [description, setDescription] = useState('')
    const maxDescriptionLength = 500
    const handleDescriptionChange = (text) => {
        setDescription(text)
    }

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <ScrollView style={styles.container}>
                <KeyboardAvoidingView>
                    <View>
                        <View>
                            <View style={styles.selectImage}>
                                <ImagePickerComponent />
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
                                        />
                                    )}
                                />
                            </View>
                        </View>
                        <View style={{ paddingTop: 10 }}>
                            <Controller
                                control={control}
                                name="description"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Descrição"
                                        onChangeText={handleDescriptionChange}
                                        value={description}
                                        multiline={true}
                                        contentStyle={{
                                            color:
                                                description.length >
                                                maxDescriptionLength
                                                    ? 'red'
                                                    : theme.colors.gray600,
                                        }}
                                        style={{
                                            minHeight: 150,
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
                                    />
                                )}
                            />
                            <Text
                                style={{
                                    position: 'absolute',
                                    bottom: 10,
                                    right: 10,
                                    color:
                                        description.length >
                                        maxDescriptionLength
                                            ? 'red'
                                            : '#B5B5B5',
                                }}
                            >
                                {description.length}/{maxDescriptionLength}
                            </Text>
                        </View>
                        <View style={{ paddingTop: 10 }}>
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
                        <Text
                            style={{
                                fontFamily: 'sora-bold',
                                fontSize: 14,
                                color: theme.colors.gray600,
                                paddingTop: 15,
                            }}
                        >
                            Seu grupo vai ser:
                        </Text>
                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-around',
                            }}
                        >
                            {groupsTypes.map((group, index) => (
                                <CheckBoxComponent
                                    key={index}
                                    label={group}
                                    onPress={() => handleCheck(group)}
                                    checked={checked.includes(group)}
                                    customCheckBoxStyles={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        paddingRight: 10,
                                    }}
                                />
                            ))}
                        </View>
                        <View>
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
                            {/* <Controller }
                                //control={control}
                                //name="tags"
                                //render={({ field: { onChange, value } }) => (
                                    // <InputComponent
                                    //     placeholder="Selecionar tags"
                                    //     onChangeText={onChange}
                                    //     value={value}
                                    // />
                                // )}
                             /> */}
                        </View>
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
                                    content={tag}
                                    onPress={() => {
                                        handleTagCheck(tag)
                                    }}
                                    isSelected={selectedTags.includes(tag)}
                                />
                            ))}
                        </View>
                    </View>
                    <View style={{ paddingTop: 30 }}>
                        <ButtonComponent
                            content="Criar grupo"
                            onPress={() => {
                                console.log(handleSubmit(getValues))
                            }}
                        />
                    </View>
                </KeyboardAvoidingView>
            </ScrollView>
        </TouchableWithoutFeedback>
    )
}
