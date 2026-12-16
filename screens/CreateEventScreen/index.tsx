/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion */
/* eslint-disable @typescript-eslint/no-misused-promises */
import { DateTimePickerEvent } from '@react-native-community/datetimepicker'
import { useNavigation } from '@react-navigation/native'
import dayjs from 'dayjs'
import { ImagePickerOptions } from 'expo-image-picker'
import { useContext, useState } from 'react'
import { Controller, useFieldArray, useFormContext } from 'react-hook-form'
import {
  Keyboard,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import TextInputMask, { Masks } from 'react-native-mask-input'
import { ActivityIndicator, Text, useTheme } from 'react-native-paper'
import { useQuery } from 'react-query'
import { ButtonComponent } from '../../components/ButtonComponent'
import { CheckboxComponent } from '../../components/CheckboxComponent'
import { DatePickerComponent } from '../../components/DatePickerComponent'
import { InputComponent } from '../../components/InputComponent'
import { TagComponent } from '../../components/TagComponent'
import { UploadImageComponent } from '../../components/UploadImageComponent'
import { AuthContext } from '../../contexts/AuthContext'
import { EventsContext } from '../../contexts/EventsContext'
import { EventsNavigatorRoutesProps } from '../../routes/AppRoutes/EventsRoutes'
import { Queries, queryClient } from '../../services/query'
import { fetchTags } from '../../services/tags/tagService'
import { ICreateEvent } from '../../shared/ICreateEvent'
import { theme } from '../../theme'
import { requestMediaLibraryPermission } from '../../utils/requestMediaLibraryPermission'
import { uploadImage } from '../../utils/uploadImage'

export function CreateEventScreen() {
  const navigation = useNavigation<EventsNavigatorRoutesProps>()
  const { colors } = useTheme<typeof theme>()
  const { createEvent, loading } = useContext(EventsContext)
  const { userData } = useContext(AuthContext)
  const [imageIsLoading, setImageIsLoading] = useState(false)
  const [showDate, setShowDate] = useState(false)
  const [showTime, setShowTime] = useState(false)
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useFormContext<ICreateEvent>()
  const { fields, append, remove } = useFieldArray<ICreateEvent>({
    control,
    name: 'tags',
  })
  const { data: tags, isLoading } = useQuery([Queries.GET_TAGS], fetchTags, {})
  const createEventUploadOptions: ImagePickerOptions = {
    aspect: [16, 9],
    base64: true,
  }

  async function handleUploadImage() {
    const permission = await requestMediaLibraryPermission()

    if (permission.granted) {
      try {
        setImageIsLoading(true)

        const resp = await uploadImage({
          setValue,
          uploadOptions: createEventUploadOptions,
        })

        return resp
      } catch (error) {
        console.error(error)
      } finally {
        setImageIsLoading(false)
      }
    }
  }

  function onChangeDate(event: DateTimePickerEvent, date?: Date | undefined) {
    const currentDate = date
    if (Platform.OS === 'android') {
      setShowDate(false)
    }
    setValue('date', currentDate as Date)
  }

  function onChangeTime(event: DateTimePickerEvent, time?: Date | undefined) {
    const currentTime = time
    if (Platform.OS === 'android') {
      setShowTime(false)
    }
    setValue('time', currentTime as Date)
  }

  async function handleCreateEvent() {
    console.log('criando')
    const {
      createEventPriceSchema: { isFree, price },
      tags,
      address,
      date,
      time,
      description,
      eventImage,
      spot,
      title,
    } = watch()
    if (!eventImage) {
      return
    }
    const priceParsed = price?.replaceAll(/\D/gi, '').replace(/(\d{2})$/, '.$1')
    const dayParsed = dayjs(date).format('YYYY-MM-DD')
    const timeParsed = dayjs(time).format('HH:mm')
    const dateParsed = dayjs(`${dayParsed} ${timeParsed}`, 'YYYY-MM-DD HH:mm')

    await createEvent({
      creatorId: userData.userId,
      tags: tags.map(({ tagId }) => tagId),
      price: isFree ? undefined : parseFloat(priceParsed),
      address,
      date: dateParsed.toDate(),
      description,
      eventImage,
      spot,
      title,
    })
    await queryClient.invalidateQueries(Queries.GET_EVENTS)
    reset()
    navigation.navigate('eventList')
  }

  return (
    <TouchableWithoutFeedback
      onPress={Platform.OS === 'web' ? undefined : Keyboard.dismiss}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <UploadImageComponent
          onPress={handleUploadImage}
          image={watch('eventImage')?.uri}
          loading={imageIsLoading}
          canDelete
          onPressDelete={() => setValue('eventImage', null)}
        />
        <View
          style={{
            flex: 1,
            paddingHorizontal: 20,
          }}
        >
          <View
            style={{
              flex: 1,
              paddingTop: 30,
              gap: 10,
            }}
          >
            <Controller
              control={control}
              name="title"
              render={({ field: { onChange, value } }) => (
                <InputComponent
                  placeholder="Nome do evento"
                  onChangeText={onChange}
                  value={value}
                  errorMessage={errors.title?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="address"
              render={({ field: { onChange, value } }) => (
                <InputComponent
                  placeholder="Endereço"
                  onChangeText={onChange}
                  value={value}
                  errorMessage={errors.address?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="spot"
              render={({ field: { onChange, value } }) => (
                <InputComponent
                  placeholder="Complemento"
                  onChangeText={onChange}
                  value={value}
                  errorMessage={errors.spot?.message}
                />
              )}
            />
            <View style={{ flex: 1, flexDirection: 'row', gap: 10 }}>
              <View style={{ flex: 1 }}>
                <Controller
                  control={control}
                  name="date"
                  render={({ field: { value } }) => (
                    <DatePickerComponent
                      onChange={onChangeDate}
                      mode="date"
                      value={value}
                      show={showDate}
                      placeholder={value.toLocaleDateString('pt-br')}
                      onPress={() => setShowDate(!showDate)}
                    />
                  )}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Controller
                  control={control}
                  name="time"
                  render={({ field: { value } }) => (
                    <DatePickerComponent
                      onChange={onChangeTime}
                      mode="time"
                      value={value}
                      show={showTime}
                      placeholder={dayjs(value).format('HH:mm')}
                      onPress={() => setShowTime(!showTime)}
                    />
                  )}
                />
              </View>
            </View>
            <Controller
              control={control}
              name="description"
              render={({ field: { onChange, value } }) => (
                <InputComponent
                  placeholder="Descrição"
                  onChangeText={onChange}
                  value={value}
                  errorMessage={errors.description?.message}
                  multiline
                  numberOfLines={8}
                  contentStyle={{
                    height: 100,
                    color: colors.gray500,
                    top: Platform.OS === 'android' ? 10 : 0,
                  }}
                />
              )}
            />
            <Controller
              control={control}
              name="createEventPriceSchema.isFree"
              defaultValue={false}
              render={({ field: { value } }) => (
                <CheckboxComponent
                  checked={value}
                  onPress={() =>
                    setValue('createEventPriceSchema.isFree', !value)
                  }
                  label="Grátis"
                  errorMessage={errors.createEventPriceSchema?.isFree?.message}
                />
              )}
            />
            {!watch('createEventPriceSchema.isFree') && (
              <Controller
                control={control}
                name="createEventPriceSchema.price"
                render={({ field: { onChange, value } }) => (
                  <InputComponent
                    keyboardType="numeric"
                    placeholder="Preço"
                    onChangeText={onChange}
                    value={value}
                    errorMessage={
                      errors.createEventPriceSchema?.price?.message as string
                    }
                    render={(props) => (
                      <TextInputMask
                        {...props}
                        mask={Masks.BRL_CURRENCY}
                        maxLength={10}
                      />
                    )}
                  />
                )}
              />
            )}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingVertical: 10,
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: 'sora-semibold',
                  color: colors.gray700,
                }}
              >
                Escolha as tags:
              </Text>
              <Text
                style={{
                  color: colors.error,
                  fontFamily: 'sora-medium',
                  fontSize: 12,
                }}
              >
                {errors.tags?.message}
              </Text>
            </View>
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
          <View style={{ paddingTop: 30 }}>
            <ButtonComponent
              isLoading={loading}
              content="Concluir"
              onPress={handleSubmit(handleCreateEvent)}
            />
          </View>
        </View>
      </ScrollView>
    </TouchableWithoutFeedback>
  )
}
