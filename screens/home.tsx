import React from "react";
import { StyleSheet, View } from "react-native";
import { Text, Button } from "react-native-paper";
import { globalStyles } from "../styles/global";

const Home = ({navigation}) => {
    return (
        <View style={styles.container}>
            <Text style={globalStyles.titleText} variant="displayLarge">Bem vindo!</Text>
            <Button mode="contained" onPress={() => navigation.navigate('Groups')}>Ir para Grupos</Button>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center'
    }
})

export default Home