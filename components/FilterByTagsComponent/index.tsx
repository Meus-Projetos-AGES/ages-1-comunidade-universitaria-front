import { useContext } from 'react'
import { ScrollView, Text, TouchableOpacity } from 'react-native'
import { useTheme } from 'react-native-paper'
import { TagsContext } from '../../contexts/TagsContext'
import { theme } from '../../theme'
import { FilterComponent } from '../FilterComponent'

interface FilterByTagsComponentProps {
  navigationFunction?: () => void
}

export function FilterByTagsComponent({
  navigationFunction,
}: FilterByTagsComponentProps) {
  const { colors } = useTheme<typeof theme>()
  const { tags, selectedTags, setSelectedTags } = useContext(TagsContext)
  return (
    <ScrollView
      horizontal={true}
      contentContainerStyle={{
        flexGrow: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
      }}
      showsHorizontalScrollIndicator={false}
    >
      <FilterComponent
        tags={tags?.map((tag) => ({
          content: tag.label,
          isSelected: selectedTags.includes(tag.tagId),
          onPress: () => {
            setSelectedTags(
              selectedTags.includes(tag.tagId)
                ? selectedTags.filter((tagId) => tagId !== tag.tagId)
                : [...selectedTags, tag.tagId],
            )
          },
        }))}
      />
      <TouchableOpacity onPress={navigationFunction}>
        <Text
          style={{
            color: colors.primary,
            fontSize: 14,
            fontFamily: 'sora-medium',
            paddingRight: 20,
          }}
        >
          Ver mais
        </Text>
      </TouchableOpacity>
    </ScrollView>
  )
}
