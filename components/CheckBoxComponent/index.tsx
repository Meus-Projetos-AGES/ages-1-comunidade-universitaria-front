import * as React from 'react';
import { View, TouchableOpacity, StyleSheet  } from 'react-native';
import { Checkbox } from 'react-native-paper';
import { AntDesign } from '@expo/vector-icons';

const CheckBoxComponent = () => (

  <View>
    <Checkbox.Item label="Grátis" status="checked" />

  </View>
);


export default CheckBoxComponent;