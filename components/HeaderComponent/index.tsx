import { StyleProp, ViewStyle } from 'react-native'
import { Appbar, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

const { Header, BackAction, Content } = Appbar

interface HeaderComponentProps {
  title: string
  canGoBack?: boolean
  goBackFunction?: () => void
  customHeaderStyles?: StyleProp<ViewStyle>
}

export function HeaderComponent({
  title,
  canGoBack = false,
  goBackFunction,
  customHeaderStyles,
}: HeaderComponentProps) {
  const { colors } = useTheme<typeof theme>()

  return (
    <Header
      style={[
        {
          paddingHorizontal: 20,
          backgroundColor: 'white',
          gap: 20,
        },
        customHeaderStyles,
      ]}
      statusBarHeight={0}
      mode={canGoBack ? 'center-aligned' : 'small'}
    >
      {canGoBack ? (
        <BackAction
          style={{ backgroundColor: colors.lightBlue }}
          iconColor={colors.primary}
          size={18}
          onPress={goBackFunction}
        />
      ) : null}
      <Content
        title={title}
        titleStyle={{
          color: colors.primary,
          fontFamily: 'sora-semibold',
          fontSize: 24,
        }}
      />
    </Header>
  )
}
