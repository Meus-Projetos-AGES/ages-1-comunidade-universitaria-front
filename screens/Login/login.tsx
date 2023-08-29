import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { globalStyles } from "../../styles/global";
import { styles } from "./styles";
import { TextInput } from "react-native-paper";
import { ButtonComponent } from "../../components/ButtonComponent";

const Login = ({ navigation }) => {
    return (
      <View style={styles.container}>

        <View>
          <Image source={require('../../assets/box.png')} style = {styles.image}/>
        </View>

        <View>
            <TextInput
                style={styles.input}
                placeholder="Email"
            />
            <TextInput
                style={styles.input}
                secureTextEntry={true}
                placeholder="Senha"
            />
            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Acessar</Text>
            </TouchableOpacity>
        </View>
      </View>
    );
  };

export default Login
