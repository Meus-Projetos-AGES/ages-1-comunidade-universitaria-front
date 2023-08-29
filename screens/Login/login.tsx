import React from "react";
import { View, Text, Image } from "react-native";
import { globalStyles } from "../../styles/global";
import logo from "../../assets/logo.png";
import { styles } from "./styles";
import { TextInput } from "react-native-paper";
import { ButtonComponent } from "../../components/ButtonComponent";

const Login = ({ navigation }) => {
    return (<>
      <View style={styles.container}>
          <Image source={logo} style={styles.image}></Image>
          <Text style={styles.title}>COMUNIDADE{"\n"}UNIVERSITARIA</Text>
      </View>
      <View style={styles.container}>
          <TextInput
              style={styles.input}
              placeholder="Digite seu Email"
              placeholderTextColor={"#6b6b6b"}
              keyboardType="email-address"
          />
          <TextInput
              style={styles.input}
              placeholder="Digite sua senha"
              placeholderTextColor={"#6b6b6b"}
              keyboardType="visible-password"
          />
          <ButtonComponent content={"Login"} onPress={function (): void {
            throw new Error("Function not implemented.");
          }}></ButtonComponent>
      </View>
    </>
    );
  };

export default Login