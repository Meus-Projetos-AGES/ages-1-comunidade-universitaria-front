import { View } from "react-native"
import { Text, Modal } from "react-native-paper"
import { ButtonComponent } from "../../../../components/ButtonComponent"
import { theme } from "../../../../theme"

interface ModalSubscribeComponentProps {
    visible: boolean
    hideModal: () => void
}

export function ModalSubscribeComponent({ hideModal, visible }: ModalSubscribeComponentProps) {
    return (
        <Modal visible={visible} onDismiss={hideModal} contentContainerStyle={{
            backgroundColor: 'white',
            paddingHorizontal: 10,
            paddingVertical: 5,
            borderRadius: 15,
            marginHorizontal: 15,
            // flex: 1
        }} dismissable>
            {/* <View style={{flex: 1}}> */}
                <Text
                    style={{
                        textAlign: 'left',
                        fontFamily: 'sora-regular',
                        marginBottom: 10,
                        fontSize: 16
                    }}
                >
                    Você tem certeza que deseja
                    <Text 
                        style={{
                            color: '#0054f7'
                        }} children={" se inscrever"}></Text>
                    <Text children={" no seguinte evento:"}></Text>
                </Text>
                <Text
                    style={{
                        textAlign: 'left',
                        fontFamily: 'sora-bold',
                        fontSize: 16,
                        marginBottom: 5,
                    }}
                >
                    Nome:
                </Text>
                <Text
                    style={{
                        textAlign: 'left',
                        fontFamily: 'sora-bold',
                        fontSize: 16,
                        marginBottom: 5,
                    }}
                >
                    Local:
                </Text>
                <Text
                    style={{
                        textAlign: 'left',
                        fontFamily: 'sora-bold',
                        fontSize: 16,
                        marginBottom: 5,
                    }}
                >
                    Data:
                </Text>
                <Text
                    style={{
                        textAlign: 'left',
                        fontFamily: 'sora-bold',
                        fontSize: 16,
                        marginBottom: 5,
                    }}
                >
                    Hora:
                </Text>
                <Text
                    style={{
                        textAlign: 'left',
                        fontFamily: 'sora-bold',
                        fontSize: 16,
                        marginBottom: 5,
                    }}
                >
                    Valor:
                </Text>
                <View
                    style={{
                        marginTop: 10,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        gap: 10
                    }}
                >
                    <ButtonComponent
                        content='Sim'
                        onPress={() => { }}
                        mode="contained"
                        customButtonStyles={{
                            flex: 1
                        }}
                    />
                    <ButtonComponent
                        content='Não'
                        onPress={hideModal}
                        mode="contained"
                        customButtonStyles={{
                            flex: 1,
                            backgroundColor: theme.colors.lightBlue,
                            borderColor: theme.colors.lightBlue
                        }}
                        customTextStyles={{
                            color: theme.colors.primary
                        }}
                    />
                </View>
            {/* </View> */}
        </Modal>
    )
}
