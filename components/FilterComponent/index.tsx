import { View } from 'react-native'
import { useTheme } from 'react-native-paper'
import { theme } from '../../theme'
import { InputComponent } from '../InputComponent'
import { TagComponent, TagComponentProps } from '../TagComponent'

interface FilterComponentProps {
    tags: TagComponentProps[]
    searchBarQuery?: string
}

export function FilterComponent({
    tags,
    searchBarQuery,
}: FilterComponentProps) {
    const { colors } = useTheme<typeof theme>()

    return (
        <View style={{ paddingHorizontal: 20, paddingTop: 10, gap: 20 }}>
            <InputComponent
                style={{
                    backgroundColor: 'transparent',
                    fontSize: 14,
                    height: 50,
                }}
                contentStyle={{ fontFamily: 'sora-medium' }}
                underlineStyle={{ height: 1 }}
                underlineColor="#b5b5b5"
                activeUnderlineColor={colors.primary}
                mode="flat"
                placeholder="Pesquisar"
                value={searchBarQuery}
            />
            <View style={{ flexDirection: 'row' }}>
                {tags.map(({ content, isSelected, onPress }, index) => (
                    <TagComponent
                        key={index}
                        content={content}
                        onPress={onPress}
                        isSelected={isSelected}
                    />
                ))}
            </View>
        </View>
    )
}
