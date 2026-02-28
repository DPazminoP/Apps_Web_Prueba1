import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function PerfilScreen() {
    return (
        <View>
            <Text >Mi Perfil</Text>
            <View >
                <Text >Información de Perfil:</Text>
                <TouchableOpacity>
                    <Text>Nombre Completo:</Text>
                    <Text>Dennis Pazmiño</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text>Saludo de Bienvenida:</Text>
                    <Text>Bienvenido, Dennis</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text>Autorización de uso de datos:</Text>
                    <Text>Estado: </Text>
                </TouchableOpacity>
            </View>

            <View > 
                <Text style={styles.text}>Información de Contacto:</Text>
                <TouchableOpacity>
                    <Text>Número de celular:</Text>
                    <Text>0987654321</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text>Correo electrónico:</Text>
                    <Text>bancopichincha.org</Text>
                </TouchableOpacity>
                
            </View>
        
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
    flexDirection: "row", 
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    },

    container1:{
        flex: 1,
        backgroundColor: '#7ce46c',
        alignItems: 'left',
        justifyContent: 'center',
        padding: 15,
        marginBottom: 20, 

    },


    img:{
    width: 400,
    height: 150
    
    },

    

    text: {
    fontSize: 24, 
    fontWeight: "bold",
    textAlign:"center"
    },

    text1: {
    fontSize: 12, 
    fontWeight: "bold",
    textAlign:"center"
    },



})