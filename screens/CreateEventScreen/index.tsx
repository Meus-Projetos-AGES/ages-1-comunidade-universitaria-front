/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion */
/* eslint-disable @typescript-eslint/no-misused-promises */
import { zodResolver } from '@hookform/resolvers/zod'
import { DateTimePickerEvent } from '@react-native-community/datetimepicker'
import { ImagePickerOptions } from 'expo-image-picker'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
  Keyboard,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import TextInputMask, { Masks } from 'react-native-mask-input'
import { useTheme } from 'react-native-paper'
import { ButtonComponent } from '../../components/ButtonComponent'
import { CheckboxComponent } from '../../components/CheckboxComponent'
import { DatePickerComponent } from '../../components/DatePickerComponent'
import { InputComponent } from '../../components/InputComponent'
import { UploadImageComponent } from '../../components/UploadImageComponent'
import { ICreateEvent } from '../../shared/ICreateEvent'
import { theme } from '../../theme'
import { requestMediaLibraryPermission } from '../../utils/requestMediaLibraryPermission'
import { createEventSchema } from '../../utils/schemas/createEventSchema'
import { uploadImage } from '../../utils/uploadImage'

export function CreateEventScreen() {
  // const navigation = useNavigation<EventsNavigatorRoutesProps>()
  const { colors } = useTheme<typeof theme>()
  const [imageIsLoading, setImageIsLoading] = useState(false)
  const [showDate, setShowDate] = useState(false)
  const [showTime, setShowTime] = useState(false)

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<ICreateEvent>({
    defaultValues: {
      date: new Date(),
      time: new Date(),
      createEventPriceSchema: { isFree: true },
    },
    resolver: zodResolver(createEventSchema),
    mode: 'all',
  })
  const createEventUploadOptions: ImagePickerOptions = {
    aspect: [16, 9],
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

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <UploadImageComponent
          onPress={handleUploadImage}
          image={watch('eventImage')}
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
              name="eventName"
              render={({ field: { onChange, value } }) => (
                <InputComponent
                  placeholder="Nome do evento"
                  onChangeText={onChange}
                  value={value}
                  errorMessage={errors.eventName?.message}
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
                      placeholder={value
                        .toLocaleTimeString('pt-br')
                        .slice(0, 5)}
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
                    disabled={watch('createEventPriceSchema.isFree')}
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
            <Controller
              control={control}
              name="tags"
              render={({ field: { onChange, value } }) => (
                <InputComponent
                  placeholder="Tags #"
                  onChangeText={onChange}
                  // value={[0]}
                  errorMessage={errors.tags?.message}
                />
              )}
            />
          </View>
          <View style={{ paddingTop: 30 }}>
            <ButtonComponent
              content="Concluir"
              onPress={handleSubmit(() => {
                // await postEvent(watch())
                // await queryClient.invalidateQueries(Queries.GET_EVENTS)
                // navigation.goBack()
                console.log('ola')
              })}
            />
          </View>
        </View>
      </ScrollView>
    </TouchableWithoutFeedback>
  )
}
