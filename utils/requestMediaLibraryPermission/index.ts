import * as ImagePicker from 'expo-image-picker'

export async function requestMediaLibraryPermission() {
  try {
    return await ImagePicker.requestMediaLibraryPermissionsAsync(true)
  } catch (error) {
    console.log(error)
  }
}
