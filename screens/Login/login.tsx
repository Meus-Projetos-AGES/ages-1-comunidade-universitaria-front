import React from "react-native";
import { View, Text, Image } from "react-native";
import { globalStyles } from "../../styles/global";
import logo from "../../assets/logo.png";
import { styles } from "./styles";

const Login = ({ navigation }) => {
    return (
      <View style={styles.container}>
          <Image source={logo} style={styles.image}></Image>
          <Text style={styles.title}>COMUNIDADE {"\n"} UNIVERSITARIA</Text>
      </View>
    
    );
  };

export default Login