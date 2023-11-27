import { ActivityIndicator, ScrollView, View } from 'react-native'
import { ComponentsHome } from '../../components/ComponentsHome'
import { useQuery } from 'react-query'
import { useContext } from 'react'
import { Queries } from '../../services/query'
import { AuthContext } from '../../contexts/AuthContext'
import { getHome } from '../../services/users/userService'

export function HomeScreen() {
  const { userData } = useContext(AuthContext)

  const { data, isLoading } = useQuery(
    [Queries.GET_HOME, 'user', userData.userId],
    () => getHome(userData.userId),
    {},
  )

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      {isLoading ? (
        // Mostrar indicador de carregamento enquanto os dados estão sendo carregados
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ActivityIndicator size="large" color="#0054F7" />
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 20,
            marginTop: 30,
            marginBottom: 15,
            gap: 20,
          }}
        >
          {data.sugestoes.length !== 0 && (
            <ComponentsHome
              titleText="Sugestões para você"
              emojiText="💙 💙 💙 💙 💙"
              content={data.sugestoes}
            />
          )}

          {data.emAlta.length !== 0 && (
            <ComponentsHome
              titleText="Eventos em alta!!!"
              emojiText="🔥🔥🔥🔥🔥"
              content={data.emAlta}
            />
          )}

          {data.novos.length !== 0 && (
            <ComponentsHome
              titleText="Recém criados"
              emojiText="🥳 💙 😄 💙 🥰"
              content={data.novos}
            />
          )}
        </View>
      )}
    </ScrollView>
  )
}
