import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function InicioScreen() {
    return (
    <View >
        <TouchableOpacity style={styles.container}>
            <Image 
            style={styles.img}
            source={ { uri : "https://i.postimg.cc/nr98mrkx/portada.png"} }
            resizeMode="contain"
            />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => Alert.alert("Mensaje del sistema", "Bienvenido, Dennis")} >
            <Text style={styles.text}>Mis Productos</Text>
            <Image 
            style={styles.img}
            source={ { uri : "https://i.postimg.cc/TPnBfBPw/7-carpeta-usuario.png"} }
            resizeMode="contain"
            />
            <Text style={styles.text1}>________________________________________________________________________</Text>
            <Text style={styles.text1}>________________________________________________________________________</Text>

        </TouchableOpacity>
            
        <View style={styles.container}>
            <TouchableOpacity>
                <Image 
                    height={150}
                    width={150}
                    padding={15}
                    source={ { uri : "https://i.postimg.cc/qMRsrn7t/1-transferir-dinero.png"} }
                    resizeMode="contain"
                />
                <Text style={styles.text1}>Transferir Dinero</Text>
            </TouchableOpacity>
            
            <TouchableOpacity>
                <Image 
                    height={150}
                    width={150}
                    padding={15}
                    source={ { uri : "https://i.postimg.cc/8zfLJSM5/2-pagar.png"} }
                    resizeMode="contain"
                />
                <Text style={styles.text1}>Pagar servicios</Text>
            </TouchableOpacity>

        </View>

        <View style={styles.container}>
            <TouchableOpacity>
                <Image 
                    height={150}
                    width={150}
                    padding={15}
                    source={ { uri : "https://i.postimg.cc/DZ6Gkykf/3-tarjeta-bancaria.png"} }
                    resizeMode="contain"
                />
                <Text style={styles.text1}>Tarjetas</Text>
            </TouchableOpacity>
            
            <TouchableOpacity>
                <Image 
                    height={100}
                    width={150}
                    padding={15}
                    source={ { uri : "https://i.postimg.cc/MHrjHPGT/4-opciones.png"} }
                    resizeMode="contain"
                />
                <Text style={styles.text1}>Todas las Operaciones</Text>
                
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
        backgroundColor: '#666',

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