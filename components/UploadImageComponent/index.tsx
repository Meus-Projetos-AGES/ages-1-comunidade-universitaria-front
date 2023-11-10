import { Feather } from '@expo/vector-icons'
import { Image, TouchableOpacity, View } from 'react-native'
import {
  ActivityIndicator,
  IconButton,
  Text,
  useTheme,
} from 'react-native-paper'
import { theme } from '../../theme'

interface UploadImageComponentProps {
  image?: string
  onPress: () => void
  loading: boolean
  canDelete?: boolean
  onPressDelete?: () => void
}

export function UploadImageComponent({
  image,
  onPress,
  loading = false,
  canDelete = false,
  onPressDelete,
}: UploadImageComponentProps) {
  const { colors } = useTheme<typeof theme>()

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.lightBlue,
        height: 150,
      }}
    >
      {image ? (
        <View style={{ width: '100%', height: '100%' }}>
          <Image
            source={{ uri: image }}
            style={{ width: '100%', height: '100%' }}
          />
          {canDelete && (
            <IconButton
              icon="delete"
              iconColor={colors.error}
              size={18}
              onPress={onPressDelete}
              style={{
                position: 'absolute',
                top: 10,
                right: 10,
                backgroundColor: colors.errorContainer,
              }}
            />
          )}
        </View>
      ) : loading ? (
        <ActivityIndicator animating />
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Feather name="upload" size={28} color={colors.primary} />
          <Text
            style={{
              color: colors.gray700,
              fontFamily: 'sora-medium',
              fontSize: 14,
            }}
          >
            Upload de imagem
          </Text>
        </View>
      )}
    </TouchableOpacity>
  )
}
