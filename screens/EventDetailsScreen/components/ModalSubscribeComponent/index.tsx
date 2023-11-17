import { View } from 'react-native'
import { Text, Modal, IconButton, useTheme } from 'react-native-paper'
import { ButtonComponent } from '../../../../components/ButtonComponent'
import { theme } from '../../../../theme'

interface EventDetails {
  spot: string
  address: string
  date: string
  title: string
  price?: number
}

interface ModalSubscribeComponentProps {
  isUserSubscribed: boolean
  visible: boolean
  onDismiss: () => void
  onEngage: () => void
  eventDetails: EventDetails
}

export function ModalSubscribeComponent({
  onEngage,
  onDismiss,
  visible,
  eventDetails,
  isUserSubscribed,
}: ModalSubscribeComponentProps) {
  const { colors } = useTheme<typeof theme>()

  return (
    <Modal
      visible={visible}
      onDismiss={onDismiss}
      contentContainerStyle={{
        backgroundColor: 'white',
        paddingHorizontal: 10,
        paddingVertical: 10,
        borderRadius: 15,
        marginHorizontal: 15,
      }}
      dismissable
    >
      <Text
        style={{
          textAlign: 'left',
          fontFamily: 'sora-regular',
          marginBottom: 10,
          fontSize: 16,
          paddingHorizontal: 6,
        }}
      >
        Você tem certeza que deseja
        {isUserSubscribed ? (
          <Text
            style={{
              color: '#d50000',
            }}
          >
            {' '}
            se desinscrever
          </Text>
        ) : (
          <Text
            style={{
              color: '#0054f7',
            }}
          >
            {' '}
            se inscrever
          </Text>
        )}
        <Text> no seguinte evento:</Text>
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
          alignItems: 'center',
          flexDirection: 'row',
        }}
      >
        <IconButton
          size={20}
          icon="map-marker"
          style={{ backgroundColor: colors.lightBlue }}
          iconColor={theme.colors.primary}
        />
        <Text style={{ flex: 1 }}>
          {eventDetails.address}
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
        }} 
      >
        <IconButton
          size={20}
          icon="calendar"
          style={{ backgroundColor: colors.lightBlue }}
          iconColor={theme.colors.primary}
        />
        <Text>{new Date(eventDetails.date).toLocaleDateString('pt-br')}</Text>
        <IconButton
          size={20}
          icon="clock"
          style={{ backgroundColor: colors.lightBlue }}
          iconColor={theme.colors.primary}
        />
        <Text>
          {new Date(eventDetails.date).toLocaleTimeString('pt-br', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
      </View>
      {eventDetails.price ? (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <IconButton
            size={20}
            icon="currency-usd"
            style={{ backgroundColor: colors.lightBlue }}
            iconColor={theme.colors.primary}
          />
          <Text>
            {eventDetails.price.toLocaleString('pt-br', {
              style: 'currency',
              currency: 'BRL',
            })}
          </Text>
        </View>
      ) : <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <IconButton
              size={20}
              icon={"currency-usd"}
              style={{ backgroundColor: colors.lightBlue }}
              iconColor={theme.colors.primary}
            />
            <Text>Gratuito</Text>
          </View>
          }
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
          onPress={onEngage}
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
    </Modal>
  )
}
