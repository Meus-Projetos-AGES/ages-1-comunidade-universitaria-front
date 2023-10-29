import { zodResolver } from '@hookform/resolvers/zod'
import { DateTimePickerEvent } from '@react-native-community/datetimepicker'
import * as FileSystem from 'expo-file-system'
import * as ImagePicker from 'expo-image-picker'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import { TextInput, useTheme } from 'react-native-paper'
import { ButtonComponent } from '../../components/ButtonComponent'
import { CheckboxComponent } from '../../components/CheckboxComponent 2'
import { DatePickerComponent } from '../../components/DatePickerComponent'
import { InputComponent } from '../../components/InputComponent'
import { ICreateEvent } from '../../shared/ICreateEvent'
import { theme } from '../../theme'
import { createEventSchema } from '../../utils/schemas/createEventSchema'

export function CreateEventScreen() {
  const { colors } = useTheme<typeof theme>()
  // const navigation = useNavigation<EventsNavigatorRoutesProps>()
  const today = new Date()
  const [showDate, setShowDate] = useState(false)
  const [showTime, setShowTime] = useState(false)
  const [photoIsLoading, setPhotoIsLoading] = useState(false)
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<ICreateEvent>({
    defaultValues: {
      date: today,
      time: today,
      createEventPriceSchema: { isFree: false },
    },
    resolver: zodResolver(createEventSchema),
    mode: 'all',
  })

  function onChangeDate(event: DateTimePickerEvent, date?: Date | undefined) {
    const currentDate = date
    if (Platform.OS === 'android') {
      setShowDate(false)
    }
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
    setValue('date', currentDate as Date)
  }

  function onChangeTime(event: DateTimePickerEvent, time?: Date | undefined) {
    const currentTime = time
    if (Platform.OS === 'android') {
      setShowTime(false)
    }
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
    setValue('time', currentTime as Date)
  }

  async function handleUserPhotoSelected() {
    setPhotoIsLoading(true)

    try {
      const photoSelected = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
        aspect: [4, 4],
        allowsEditing: true,
      })

      if (photoSelected.canceled) {
        return
      }

      if (photoSelected.assets[0].uri) {
        const photoInfo = await FileSystem.getInfoAsync(
          photoSelected.assets[0].uri,
        )

        if (
          photoSelected.assets[0].fileSize &&
          photoSelected.assets[0].fileSize / 1024 / 1024 > 2
        ) {
          console.log('Upload sucessfull')
        }

        setValue('eventImage', photoSelected.assets[0].uri)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setPhotoIsLoading(false)
    }
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <KeyboardAvoidingView>
          {/* <ImageComponent label="Foto do evento" /> */}
          <View
            style={{ flex: 1, backgroundColor: colors.lightBlue }}
            // eslint-disable-next-line @typescript-eslint/no-misused-promises
            onTouchEnd={handleUserPhotoSelected}
          >
            <Image source={{ uri: watch('eventImage') }} height={150} />
          </View>
          <View
            style={{
              flex: 1,
              paddingHorizontal: 20,
            }}
          >
            <View style={{ flex: 1, paddingTop: 30, gap: 10 }}>
              <View style={{ flex: 1 }}>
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
              </View>
              <View style={{ flex: 1 }}>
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
              </View>
              <View style={{ flex: 1 }}>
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
              </View>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Controller
                    control={control}
                    name="date"
                    render={({ field: { value } }) => (
                      <DatePickerComponent
                        // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
                        value={value}
                        mode="date"
                        onChangeDate={onChangeDate}
                        placeholder={value?.toLocaleDateString('pt-br')}
                        show={showDate}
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
                        // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
                        value={value}
                        mode="time"
                        onChangeDate={onChangeTime}
                        placeholder={value?.toLocaleTimeString('pt-br')}
                        show={showTime}
                      />
                    )}
                  />
                </View>
              </View>
              <View style={{ flex: 1 }}>
                <Controller
                  control={control}
                  name="description"
                  render={({ field: { onChange, value } }) => (
                    <InputComponent
                      placeholder="Descrição"
                      onChangeText={onChange}
                      value={value}
                      errorMessage={errors.description?.message}
                    />
                  )}
                />
              </View>
              <View style={{ flex: 1 }}>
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
                      errorMessage={
                        errors.createEventPriceSchema?.isFree?.message
                      }
                    />
                  )}
                />
              </View>
              <View style={{ flex: 1 }}>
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
                        errors.createEventPriceSchema?.price?.message
                      }
                      left={<TextInput.Affix text="R$" />}
                      disabled={watch('createEventPriceSchema.isFree')}
                    />
                  )}
                />
              </View>
              <View style={{ flex: 1 }}>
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
                    // <SectionedMultiSelect
                    //   items={[]}
                    //   IconRenderer={
                    //     <Entypo name="chevron-down" size={24} color="black" />
                    //   }
                    //   selectedItems={value}
                    //   onSelectedItemsChange={onChange}
                    //   uniqueKey="id"
                    //   subKey="children"
                    //   selectText="Choose some things..."
                    //   showDropDowns
                    // />
                  )}
                />
              </View>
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
        </KeyboardAvoidingView>
      </ScrollView>
    </TouchableWithoutFeedback>
  )
}
