import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { ICreateGroup } from '../../../../shared/ICreateGroup'
import { Text, View } from 'react-native'
import { CheckBoxComponent } from '../../../../components/CheckBoxComponent'
import { Feather } from '@expo/vector-icons'
import { theme } from '../../../../theme'

export function GroupType() {
    const [checked, setChecked] = useState([])
    const [groupType, setGroupType] = useState('')
    const [groupTypeError, setGroupTypeErrorVisible] = useState(false)
    const { setError } = useForm<ICreateGroup>({
        defaultValues: {
            groupType: '',
        },
    })
    const groupsTypes = ['Publico', 'Privado', 'Invisivel']
    const handleGroupCheck = (group: string) => {
        if (checked.includes(group)) {
            const updatedList = checked.filter((item) => item !== group)
            setChecked(updatedList)
            if (groupType === group) {
                setGroupType('')
                setGroupTypeErrorVisible(true)
            } else {
                setGroupTypeErrorVisible(false)
            }
        } else {
            const updatedList = [...checked, group]
            setChecked(updatedList)
            setGroupType(group)
            setError('groupType', null)
            setGroupTypeErrorVisible(false)
        }
    }

    return (
        <View>
            <Text
                style={{
                    fontFamily: 'sora-bold',
                    fontSize: 14,
                    color: theme.colors.gray600,
                    paddingTop: 15,
                }}
            >
                Selecione o tipo de grupo:
            </Text>
            <View>
                <View
                    style={{
                        flexDirection: 'row',
                    }}
                >
                    {groupsTypes.map((group, index) => (
                        <View key={index}>
                            <CheckBoxComponent
                                label={group}
                                onPress={() => {
                                    handleGroupCheck(group)
                                }}
                                checked={groupType === group}
                                customCheckBoxStyles={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    paddingRight: 10,
                                }}
                            />
                        </View>
                    ))}
                </View>
                {setGroupTypeErrorVisible && groupTypeError && (
                    <View
                        style={{
                            flexDirection: 'row',
                            paddingRight: 10,
                        }}
                    >
                        <Feather
                            name="alert-circle"
                            size={14}
                            color={theme.colors.error}
                        />
                        <Text
                            style={{
                                color: theme.colors.error,
                                fontSize: 14,
                                paddingLeft: 5,
                            }}
                        >
                            Campo obrigatório, selecione uma opção!
                        </Text>
                    </View>
                )}
            </View>
        </View>
    )
}
