import { createDrawerNavigator } from '@react-navigation/drawer';


import { NavigationContainer } from '@react-navigation/native';
import HistorialScreen from '../screens/HistorialScreen';
import InicioScreen from '../screens/InicioScreen';
import PerfilScreen from '../screens/PerfilScreen';
import ProductosScreen from '../screens/ProductosScreen';
    const Drawer = createDrawerNavigator()
    function MyDrawer(){
        return(
            <Drawer.Navigator initialRouteName='Inicio'>
                <Drawer.Screen name="Inicio" component={InicioScreen}/>
                <Drawer.Screen name="Transacciones Realizadas" component={HistorialScreen}/>
                <Drawer.Screen name="Mis Productos" component={ProductosScreen}/>
                <Drawer.Screen name="Mi Perfil" component={PerfilScreen}/>
            </Drawer.Navigator>
        )
    }

    export function Drawer1(){
        return(
            <NavigationContainer>
                <MyDrawer/>
            </NavigationContainer>
        )
    }