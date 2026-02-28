import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function ProductosScreen() {
    let cuentasBancarias = [
    {
    nombreCuenta: "Cuenta Ahorros",
    numeroCuenta: "1234567890",
    saldoDisponible: 1500.75
    },
    {
    nombreCuenta: "Cuenta Corriente",
    numeroCuenta: "9876543210",
    saldoDisponible: 3200.00
    },
    {
    nombreCuenta: "Cuenta Nómina",
    numeroCuenta: "4567891230",
    saldoDisponible: 850.50
    },
    {
    nombreCuenta: "Cuenta Inversiones",
    numeroCuenta: "7418529630",
    saldoDisponible: 12000.00
    },
    {
    nombreCuenta: "Cuenta Estudiante",
    numeroCuenta: "3692581470",
    saldoDisponible: 250.00
    }
];
    
    return (
        <View>
        <Text style={styles.text}>Mis Productos</Text>
        <FlatList
            data={cuentasBancarias}
            renderItem={({item})=>
            <TouchableOpacity onPress={() => Alert.alert("Mensaje del sistema", "Número de cuenta: " + item.numeroCuenta+"\nNombre de la cuenta: "+item.nombreCuenta+"\nSaldo disponible: "+item.saldoDisponible)} 
                style={styles.container1}
            >
                <Text style={styles.text2}>{item.nombreCuenta} </Text>
                <Text>{item.numeroCuenta} </Text>
                <Text>{item.saldoDisponible} </Text>
            </TouchableOpacity>
            }
        />

        </View>

    )
}

const styles = StyleSheet.create({
    container1:{
        flex: 1,
        backgroundColor: '#7ce46c',
        alignItems: 'left',
        justifyContent: 'center',
        padding: 15,
        marginBottom: 20, 

    },
    
    text: {
    fontSize: 24, 
    fontWeight: "bold",
    textAlign:"center"
    },

    text2: {
    fontSize: 15, 
    fontWeight: "bold",
    textAlign:"center"
    },
})