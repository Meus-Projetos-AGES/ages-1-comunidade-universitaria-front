import { useState } from "react"
import { View } from "react-native"
import { Text, Modal, Portal, PaperProvider, Button, Provider } from "react-native-paper"
import { ButtonComponent } from "../../../../components/ButtonComponent"
import { theme } from "../../../../theme"

const isUserSubscribed = false

export function ModalSubscribeComponent() {

    const [visible, setVisible] = useState(false);

    const showModal = () => setVisible(true);
    const hideModal = () => setVisible(false);

    const containerStyle = {
        backgroundColor: 'white',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 15,
        marginHorizontal: 15,
    }

    return (
        <View style={{flex: 1}}>
            <ButtonComponent
                content= {isUserSubscribed ? 'Inscrito' : 'Inscrever-se'}
                onPress={showModal}
                mode="contained"
            />
            <Modal visible={visible} onDismiss={hideModal} contentContainerStyle={containerStyle}>
                <View>
                    <Text
                        style={{
                            textAlign: 'left',
                            fontFamily: 'sora-regular',
                            marginBottom: 10,
                            fontSize: 16
                        }}
                    >
                        Você tem certeza que deseja se inscrever no seguinte evento? 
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
                    {/*Botões*/}
                    <View
                        style={{
                            marginTop: 10,
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                        }}
                    >
                        <ButtonComponent
                            content='Sim'
                            onPress={() => {}}
                            mode="contained"
                            customButtonStyles={{
                                width: '48%',
                                height: '100%',
                            }}
                        />
                        <ButtonComponent
                            content='Não'
                            onPress={hideModal}
                            mode="contained"
                            customButtonStyles={{
                                width: '48%',
                                height: '100%',
                                backgroundColor: theme.colors.lightBlue,
                                borderColor: theme.colors.lightBlue
                            }}
                            customTextStyles={{
                                color: theme.colors.primary
                            }}
                        />
                    </View>
                </View>
            </Modal>
        </View>
    )
}
