import { ScrollView } from 'react-native'
import { TagComponent, TagComponentProps } from '../TagComponent'

interface FilterComponentProps {
  tags: TagComponentProps[]
}

export function FilterComponent({ tags }: FilterComponentProps) {
  return (
    <ScrollView
      horizontal={true}
      contentContainerStyle={{
        flexGrow: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 20,
        gap: 10,
      }}
    >
      {tags.map(({ content, isSelected, onPress }) => (
        <TagComponent
          key={content}
          content={content}
          onPress={onPress}
          isSelected={isSelected}
        />
      ))}
    </ScrollView>
  )
}
