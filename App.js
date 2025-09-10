import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import TelaClientes from "./TelaClientes";
import TelaTransferencias from "./TelaTransferencias";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Clientes" component={TelaClientes} />
        <Tab.Screen name="Transferências" component={TelaTransferencias} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
