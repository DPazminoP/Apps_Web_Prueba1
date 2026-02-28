import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import transacciones from "../assets/data/transacciones.json"
import Tarjeta from '../components/Tarjeta'


export default function HistorialScreen() {
    return (
    <View>
        <Text>Historial De Transacciones</Text>
        
        <FlatList
        data={transacciones}
        renderItem={({item})=>
            <View>
                <Text>___________________________</Text>
                <Text>{item.numero_cuenta} </Text>
                <Text>{item.titular} </Text>
                <Text>{item.fecha} </Text>
                <Text>{item.descripcion} </Text>
                <Text>{item.monto} </Text>
                <Text>Saldo: {item.saldo_actual} </Text>
                <Text>___________________________</Text>

            </View>
    
        }
        />

        
    </View>
    )
}

const styles = StyleSheet.create({})