import { FlatList, View } from 'react-native'
import { Text, useTheme } from 'react-native-paper'
import { GroupCardComponent } from '../../components/GroupCardComponent'
import { IGroup } from '../../shared/IGroup'
import { theme } from '../../theme'

export function GroupListScreen() {
  const { colors } = useTheme<typeof theme>()
  const groupsMock: IGroup[] = [
    {
      id: 1,
      name: 'PUCRS 32',
      photoUrl: 'https://picsum.photos/200/300',
      tags: [],
      description: '',
      participants: 250,
    },
    {
      id: 2,
      name: 'CAFEINADOS',
      photoUrl: 'https://picsum.photos/400/300',
      tags: [],
      description: '',
      participants: 100,
    },
    {
      id: 3,
      name: 'MEDITAÇÃO',
      photoUrl: 'https://picsum.photos/200/100',
      tags: [],
      description: '',
      participants: 602,
    },
    {
      id: 4,
      name: 'PREDIO 6',
      photoUrl: 'https://picsum.photos/200/200',
      tags: [],
      description: '',
      participants: 4720,
    },
    {
      id: 5,
      name: 'FORMAIS ES',
      photoUrl: 'https://picsum.photos/200/500',
      tags: [],
      description: '',
      participants: 320,
    },
    {
      id: 6,
      name: 'FUTEBOL PUCRS',
      photoUrl: 'https://picsum.photos/200/900',
      tags: [],
      description: '',
      participants: 2,
    },
  ]

  return (
    <>
      <Text
        style={{
          color: colors.primary,
          position: 'absolute',
          top: '45%',
          fontSize: 42,
          fontFamily: 'sora-semibold',
          width: '100%',
          textAlign: 'center',
        }}
      >
        Em breve...
      </Text>
      <View
        style={{
          flex: 1,
          paddingHorizontal: 20,
          paddingTop: 20,
          opacity: 0.12,
        }}
      >
        <FlatList
          data={groupsMock}
          showsVerticalScrollIndicator={false}
          numColumns={2}
          renderItem={({ item }) => {
            return (
              <GroupCardComponent
                key={item.id}
                onPress={() => console.log('pressed')}
                groupName={item.name}
                groupPhotoUrl={item.photoUrl}
                participants={item.participants}
              />
            )
          }}
        />
      </View>
    </>
  )
}
