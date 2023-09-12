import React, { useState } from 'react'
import { Text, View } from 'react-native'
import { ButtonComponent } from '../../components/ButtonComponent'
import { TagComponent } from '../../components/TagComponent'
import { theme } from '../../theme'

export default function InterestScreen() {
    const { colors } = theme

    const [isSelected, setIsSelected] = useState<boolean>(false)

    return (
        <View
            style={{ width: '100%', height: '100%', backgroundColor: 'white' }}
        >
            <View style={{ flex: 1, paddingHorizontal: 30 }}>
                <Text
                    style={{
                        fontFamily: 'sora-bold',
                        fontSize: 28,
                        paddingTop: 48,
                        paddingBottom: 20,
                        color: colors.primary,
                    }}
                >
                    Selecione seus interesses
                </Text>
                <Text
                    style={{
                        fontFamily: 'sora-regular',
                        fontSize: 16,
                        paddingBottom: 40,
                        color: '#808080',
                    }}
                >
                    Obtenha recomendações mais interessantes
                </Text>
                <View
                    style={{
                        flexWrap: 'wrap',
                        flexDirection: 'row',
                        gap: 10,
                    }}
                >
                    <TagComponent
                        content="Comédia"
                        isSelected={isSelected}
                        onPress={() => setIsSelected(!isSelected)}
                    />
                    <TagComponent
                        content="Estudos"
                        isSelected={isSelected}
                        onPress={() => setIsSelected(!isSelected)}
                    />
                    <TagComponent
                        content="Jogos"
                        isSelected={isSelected}
                        onPress={() => setIsSelected(!isSelected)}
                    />
                    <TagComponent
                        content="Exatas"
                        isSelected={isSelected}
                        onPress={() => setIsSelected(!isSelected)}
                    />
                    <TagComponent
                        content="Esportes"
                        isSelected={isSelected}
                        onPress={() => setIsSelected(!isSelected)}
                    />
                    <TagComponent
                        content="Artes"
                        isSelected={isSelected}
                        onPress={() => setIsSelected(!isSelected)}
                    />
                    <TagComponent
                        content="Eventos"
                        isSelected={isSelected}
                        onPress={() => setIsSelected(!isSelected)}
                    />
                    <TagComponent
                        content="Humanas"
                        isSelected={isSelected}
                        onPress={() => setIsSelected(!isSelected)}
                    />
                </View>
            </View>
            <View style={{ paddingBottom: 40, paddingHorizontal: 30 }}>
                <ButtonComponent content="Começar" onPress={() => {}} />
            </View>
        </View>
    )
}
