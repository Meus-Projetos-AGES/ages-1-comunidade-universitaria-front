import { Image, View } from 'react-native'
import { Card, IconButton, Text } from 'react-native-paper'
import { IEventHome } from '../../shared/IEvent'
import { TagComponent } from '../TagComponent'

interface EventHomeComponentProps extends IEventHome {
  onPress: () => void
}

export function EventHomeComponent({
  title,
  date,
  photoURL,
  tags,
  onPress,
}: EventHomeComponentProps) {
  return (
    <Card
      onPress={onPress}
      style={{
        borderRadius: 10.374,
        backgroundColor: '#FFFFFF',
        alignItems: 'stretch',
        width: '100%',
        shadowOpacity: 0,
        alignContent: 'center',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          height: 115,
          width: '100%',
          borderRadius: 15,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            flex: 1,
            alignItems: 'center',
            paddingHorizontal: 10,
            justifyContent: 'space-between',
          }}
        >
          <Image
            source={{ uri: photoURL }}
            style={{
              alignItems: 'center',
              height: 70,
              width: 70,
              borderRadius: 50,
              borderWidth: 3,
              borderColor: '#cdcdcd',
              marginRight: 14,
            }}
          />

          <View
            style={{
              height: 73,
              width: 2,
              backgroundColor: '#cdcdcd',
              marginHorizontal: 8,
            }}
          />

          <View
            style={{
              flexDirection: 'column',
              flex: 1,
              justifyContent: 'space-between',
            }}
          >
            <Text
              style={{
                fontFamily: 'sora-bold',
                textAlign: 'center',
                justifyContent: 'center',
                fontSize: 15,
                marginBottom: 6,
                width: '100%',
                paddingHorizontal: 8,
              }}
              numberOfLines={1}
            >
              {title}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                paddingHorizontal: 3,
                alignItems: 'center',
                gap: -1,
                paddingRight: 12,
                height: 20,
                // backgroundColor: 'red',
                justifyContent: 'center',
              }}
            >
              <IconButton
                icon="calendar-month-outline"
                size={18}
                iconColor="#0054f7"
              />
              <Text
                style={{
                  fontFamily: 'sora-bold',
                  textAlign: 'center',
                  fontSize: 10,
                  marginLeft: -7,
                  textTransform: 'uppercase',
                }}
              >
                {new Date(date).toLocaleDateString('pt-br', {
                  day: '2-digit',
                  month: 'short',
                })}
              </Text>

              <IconButton
                icon="clock-time-three-outline"
                size={18}
                iconColor="#0054f7"
              />
              <Text
                style={{
                  fontFamily: 'sora-bold',
                  textAlign: 'center',
                  fontSize: 10,
                  marginLeft: -7,
                }}
              >
                {new Date(date).toLocaleTimeString('pt-br', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 7,
                gap: 8,
              }}
            >
              {tags.map((tag, i) => (
                <TagComponent
                  key={i}
                  content={tag.label}
                  onPress={function (): void {}}
                  isSelected={true}
                  labelStyles={[
                    {
                      flex: 1,
                      marginLeft: 5,
                      marginRight: 5,
                      marginTop: -3,
                      marginBottom: 3,
                      height: 14,
                      fontSize: 8,
                      color: 'white',
                      textAlignVertical: 'center',
                      textAlign: 'center',
                    },
                  ]}
                  customTagStyles={{
                    maxWidth: 90,
                    minWidth: 48,
                  }}
                />
              ))}
            </View>
          </View>
        </View>
      </View>
    </Card>
  )
}
