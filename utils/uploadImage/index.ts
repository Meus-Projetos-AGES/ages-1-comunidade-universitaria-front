import * as FileSystem from 'expo-file-system'
import * as ImagePicker from 'expo-image-picker'
import { UseFormSetValue } from 'react-hook-form'
import { ICreateEvent } from '../../shared/ICreateEvent'

interface IUploadImageProps {
  setValue: UseFormSetValue<ICreateEvent>
  uploadOptions: ImagePicker.ImagePickerOptions
  maxFileSize?: number
}

export async function uploadImage({
  setValue,
  uploadOptions: {
    allowsEditing = true,
    mediaTypes = ImagePicker.MediaTypeOptions.Images,
    ...props
  },
  maxFileSize = 4,
}: IUploadImageProps) {
  const photoSelected = await ImagePicker.launchImageLibraryAsync({
    allowsEditing,
    mediaTypes,
    ...props,
  })

  if (photoSelected.canceled) {
    return
  }

  if (photoSelected.assets[0].uri) {
    await FileSystem.getInfoAsync(photoSelected.assets[0].uri)

    if (
      photoSelected.assets[0].fileSize &&
      photoSelected.assets[0].fileSize / 1024 / 1024 <= maxFileSize
    ) {
      console.log('Upload sucessfull')
    }

    setValue('eventImage', photoSelected.assets[0].uri)
  }
}
