import { useState } from 'react'
import { Image, TouchableOpacity } from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import { IconButton } from 'react-native-paper'
import { theme } from '../../theme'
import { Text } from 'react-native'

export function ImagePickerComponent({ label }) {
    const [image, setImage] = useState(null)
    const [showImage, setshowImage] = useState(true)

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
        })
        if (!result.canceled) {
            setImage(result.assets[0].uri)
            setshowImage(false)
        }
    }

    return (
        <TouchableOpacity
            onPress={void pickImage}
            style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            {showImage && (
                <>
                    <IconButton
                        icon="download"
                        iconColor={theme.colors.primary}
                        size={30}
                    />
                    <Text
                        style={{
                            color: theme.colors.primary,
                            fontWeight: 'bold',
                            fontSize: 16,
                            marginTop: 10,
                        }}
                    >
                        {label}
                    </Text>
                </>
            )}
            {image && (
                <Image
                    source={{ uri: image }}
                    style={{ width: 200, height: 200 }}
                />
            )}
        </TouchableOpacity>
    )
}
