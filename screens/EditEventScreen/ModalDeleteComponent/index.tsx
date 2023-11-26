import { View, Text, Modal } from 'react-native'
import { IconButton, useTheme } from 'react-native-paper'
import { ButtonComponent } from '../../../components/ButtonComponent'
import { theme } from '../../../theme'
import { styles } from './styles'

interface EventDetails {
  date: string
  title: string
}

interface ModalDeleteComponentProps {
  visible: boolean
  onDismiss: () => void
  onConfirm: () => void
  eventDetails: EventDetails
}

export function ModalDeleteComponent({
  onConfirm,
  onDismiss,
  visible,
  eventDetails,
}: ModalDeleteComponentProps) {
  const { colors } = useTheme()

  return (
    <Modal visible={visible} onDismiss={onDismiss} transparent={true}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text
            style={{
              textAlign: 'left',
              fontFamily: 'sora-regular',
              marginBottom: 10,
              fontSize: 16,
              paddingHorizontal: 6,
            }}
          >
            Você tem certeza que deseja{' '}
            <Text style={{ color: '#d50000' }}>deletar</Text> o seguinte evento:
          </Text>
          <Text
            style={{
              textAlign: 'left',
              fontFamily: 'sora-bold',
              fontSize: 16,
              marginBottom: 10,
              paddingHorizontal: 6,
            }}
          >
            {eventDetails.title}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <IconButton
              size={20}
              icon="calendar"
              style={{ backgroundColor: theme.colors.lightBlue }}
              iconColor={theme.colors.primary}
            />
            <Text>
              {new Date(eventDetails.date).toLocaleDateString('pt-br')}
            </Text>
            <IconButton
              size={20}
              icon="clock"
              style={{ backgroundColor: theme.colors.lightBlue }}
              iconColor={theme.colors.primary}
            />
            <Text>
              {new Date(eventDetails.date).toLocaleTimeString('pt-br', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
          </View>
          <View
            style={{
              marginTop: 10,
              flexDirection: 'row',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <ButtonComponent
              content="Sim"
              onPress={onConfirm}
              mode="contained"
              customButtonStyles={{
                flex: 1,
              }}
            />
            <ButtonComponent
              content="Não"
              onPress={onDismiss}
              mode="contained"
              customButtonStyles={{
                flex: 1,
                backgroundColor: theme.colors.lightBlue,
                borderColor: theme.colors.lightBlue,
              }}
              customTextStyles={{
                color: theme.colors.primary,
              }}
            />
          </View>
        </View>
      </View>
    </Modal>
  )
}
