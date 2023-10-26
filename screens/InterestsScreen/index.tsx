import { useContext } from 'react'
import { Controller, useFieldArray, useFormContext } from 'react-hook-form'
import { Text, View } from 'react-native'
import { useTheme } from 'react-native-paper'
import { ButtonComponent } from '../../components/ButtonComponent'
import { TagComponent } from '../../components/TagComponent'
import { TagsContext } from '../../contexts/TagsContext'
import { IInterests } from '../../shared/IInterests'
import { theme } from '../../theme'

export default function InterestScreen() {
  const { colors } = useTheme<typeof theme>()
  const { tags } = useContext(TagsContext)
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useFormContext<IInterests>()
  const { fields, append, remove } = useFieldArray<IInterests>({
    control,
    name: 'tags',
  })

  return (
    <View
      style={{
        flex: 1,
        paddingVertical: 40,
      }}
    >
      <View style={{ flex: 1, paddingHorizontal: 30 }}>
        <Text
          style={{
            fontFamily: 'sora-bold',
            fontSize: 28,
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
            color: '#808080',
          }}
        >
          Obtenha recomendações mais interessantes
        </Text>
        <Text
          style={{
            paddingVertical: 30,
            color: colors.error,
            fontFamily: 'sora-medium',
          }}
        >
          {errors.tags?.message}
        </Text>
        <View
          style={{
            flexWrap: 'wrap',
            flexDirection: 'row',
            gap: 10,
          }}
        >
          <Controller
            control={control}
            name="tags"
            render={() => (
              <>
                {tags?.map(({ tagId, label }) => (
                  <TagComponent
                    key={tagId}
                    content={label}
                    onPress={
                      // eslint-disable-next-line no-extra-boolean-cast
                      !!fields.find((tagAux) => tagAux?.tagId === tagId)
                        ? () =>
                            remove(
                              fields.findIndex(
                                (tagAux) => tagAux.tagId === tagId,
                              ),
                            )
                        : () => append({ tagId, label })
                    }
                    isSelected={
                      !!fields.find((tagAux) => tagAux?.tagId === tagId)
                    }
                  />
                ))}
              </>
            )}
          />
        </View>
      </View>
      <View style={{ paddingHorizontal: 30 }}>
        <ButtonComponent
          content="Começar"
          onPress={handleSubmit(() => console.log('ola'))}
        />
      </View>
    </View>
  )
}
