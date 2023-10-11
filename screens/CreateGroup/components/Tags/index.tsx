import { Feather } from '@expo/vector-icons'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Text, View } from 'react-native'
import { TagComponent } from '../../../../components/TagComponent'
import { ICreateGroup } from '../../../../shared/ICreateGroup'
import { theme } from '../../../../theme'

export function Tags() {
    const [selectedTags, setSelectedTags] = useState([])
    const [tagErrorVisible, setTagErrorVisible] = useState(false)
    useForm<ICreateGroup>({
        defaultValues: {
            groupTags: [],
        },
    })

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
    const handleTagCheck = (tag: any) => {
        const updatedTags = selectedTags.includes(tag)
            ? selectedTags.filter((selectedTag) => selectedTag !== tag)
            : [...selectedTags, tag]
        if (updatedTags.length === 0) {
            setTagErrorVisible(true)
            setSelectedTags(updatedTags)
        } else if (updatedTags.length <= maxSelectedTags) {
            setTagErrorVisible(false)
            const newUpdatedTags = [...updatedTags]
            setSelectedTags(newUpdatedTags)
        } else {
            setTagErrorVisible(true)
        }
    }

    return (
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
                        content={selectedTags.includes(tag) ? tag : tag}
                        onPress={() => {
                            handleTagCheck(tag)
                        }}
                        isSelected={selectedTags.includes(tag)}
                    />
                ))}
            </View>
            {tagErrorVisible && (
                <View
                    style={{
                        flexDirection: 'row',
                        top: 10,
                    }}
                >
                    <Feather
                        name="alert-circle"
                        size={14}
                        color={theme.colors.error}
                    />
                    <Text
                        style={{
                            color: theme.colors.error,
                            fontSize: 14,
                            paddingLeft: 5,
                        }}
                    >
                        Selecione de 1 até 3 tags
                    </Text>
                </View>
            )}
        </>
    )
}
