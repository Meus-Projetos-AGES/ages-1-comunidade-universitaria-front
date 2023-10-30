import { useContext } from 'react'
import { Controller, useFieldArray, useFormContext } from 'react-hook-form'
import { Text, View } from 'react-native'
import { ActivityIndicator, useTheme } from 'react-native-paper'
import { useQuery } from 'react-query'
import { ButtonComponent } from '../../components/ButtonComponent'
import { TagComponent } from '../../components/TagComponent'
import { AuthContext } from '../../contexts/AuthContext'
import { Queries } from '../../services/query'
import { fetchTags } from '../../services/tags/tagService'
import { IInterests } from '../../shared/IInterests'
import { theme } from '../../theme'

export default function InterestScreen() {
  const { colors } = useTheme<typeof theme>()
  const { loading, userData, updateUserTags, refreshToken } =
    useContext(AuthContext)
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useFormContext<IInterests>()
  const { fields, append, remove } = useFieldArray<IInterests>({
    control,
    name: 'tags',
  })
  const { data: tags, isLoading } = useQuery([Queries.GET_TAGS], fetchTags, {})

  async function handleUpdateUserTags() {
    await updateUserTags(
      userData.userId,
      watch('tags').map(({ tagId }) => tagId),
    )
    await refreshToken()
  }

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
        <View style={{ height: 60, justifyContent: 'center' }}>
          <Text
            style={{
              color: colors.error,
              fontFamily: 'sora-medium',
            }}
          >
            {errors.tags?.message}
          </Text>
        </View>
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
              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  gap: 10,
                  flexWrap: 'wrap',
                  justifyContent: isLoading ? 'center' : 'flex-start',
                }}
              >
                {isLoading ? (
                  <ActivityIndicator animating />
                ) : (
                  tags?.map(({ tagId, label }) => (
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
                  ))
                )}
              </View>
            )}
          />
        </View>
      </View>
      <View style={{ paddingHorizontal: 30 }}>
        <ButtonComponent
          isLoading={loading}
          content="Começar"
          onPress={handleSubmit(handleUpdateUserTags)}
        />
      </View>
    </View>
  )
}
