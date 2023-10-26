import { Controller, useFieldArray, useFormContext } from 'react-hook-form'
import { Text, View } from 'react-native'
import { useTheme } from 'react-native-paper'
import { ButtonComponent } from '../../components/ButtonComponent'
import { TagComponent } from '../../components/TagComponent'
import { IInterests } from '../../shared/IInterests'
import { theme } from '../../theme'

export default function InterestScreen() {
  const { colors } = useTheme<typeof theme>()
  // const { tags } = useContext(TagsContext)
  const { control, watch } = useFormContext<IInterests>()
  const { fields, append, remove } = useFieldArray<IInterests>({
    control,
    name: 'tags',
  })

  // console.log(watch('tags'))

  return (
    <View style={{ width: '100%', height: '100%', backgroundColor: 'white' }}>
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
          {/* {tags.map(({ label, tagId }, index) => (
            <Controller
              key={tagId}
              control={control}
              name={`tags.${index}`}
              render={({ field: { value } }) => (
                <TagComponent content={label} isSelected onPress={() => {}} />
              )}
            />
          ))} */}
          <Controller
            control={control}
            name={`tags.0`}
            render={({ field: { value } }) => (
              <TagComponent content="Comédia" isSelected onPress={() => {}} />
            )}
          />
        </View>
      </View>
      <View style={{ paddingBottom: 40, paddingHorizontal: 30 }}>
        <ButtonComponent content="Começar" onPress={() => {}} />
      </View>
    </View>
  )
}
