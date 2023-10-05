import { Button, Text } from 'react-native-paper'
import { IconSource } from 'react-native-paper/lib/typescript/components/Icon'

interface TabProfileComponentProps {
    icon: IconSource
    label: string
}

export function TabProfileComponent({ icon, label }: TabProfileComponentProps) {
    return (
        <Button
            icon={icon}
            style={{
                height: 50,
                borderRadius: 0,
                alignItems: 'flex-start',
                justifyContent: 'center',
            }}
            // onPress={() => console.log('Pressed')}
        >
            <Text style={{ fontSize: 12, fontFamily: 'sora-semibold' }}>
                {label}
            </Text>
            {/* Colocar seta aqui */}
        </Button>
    )
}
