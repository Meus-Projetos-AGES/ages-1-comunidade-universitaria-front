import { useNavigation } from '@react-navigation/native'
import { Text, View } from 'react-native'
import { ButtonComponent } from '../../components/ButtonComponent'
import { EventsNavigatorRoutesProps } from '../../routes/AppRoutes/EventsRoutes'
import { useContext } from 'react'
import { TagsContext } from '../../contexts/TagsContext'
import { TagComponent } from '../../components/TagComponent'
import { useTheme } from 'react-native-paper'
import { theme } from '../../theme'

export function ChooseTagsScreen() {
  const { colors } = useTheme<typeof theme>()
  const navigation = useNavigation<EventsNavigatorRoutesProps>()
  const { tags, selectedTags, setSelectedTags } = useContext(TagsContext)

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 30,
        paddingTop: 30,
        paddingBottom: 15,
      }}
    >
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 14,
            fontFamily: 'sora-medium',
            color: colors.gray500,
          }}
        >
          Selecione as Tags que mais combinam com o evento no qual você está
          procurando:
        </Text>
        <View
          style={{
            flex: 1,
            gap: 10,
            paddingTop: 50,
            flexDirection: 'row',
            flexWrap: 'wrap',
          }}
        >
          {tags?.map(({ tagId, label }) => (
            <TagComponent
              key={tagId}
              content={label}
              onPress={() =>
                setSelectedTags(
                  selectedTags.includes(tagId)
                    ? selectedTags.filter((tagIdAux) => tagIdAux !== tagId)
                    : [...selectedTags, tagId],
                )
              }
              isSelected={selectedTags.includes(tagId)}
            />
          ))}
        </View>
      </View>
      <View style={{ width: '100%' }}>
        <ButtonComponent
          content="Confirmar"
          onPress={() => navigation.navigate('eventList')}
        />
      </View>
    </View>
  )
}
