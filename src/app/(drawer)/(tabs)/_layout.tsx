import { MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (<Tabs screenOptions={{ 
    headerShown: false,
    headerStyle: {
      backgroundColor: '#6200ee',
    },
    headerTintColor: '#fff',
    headerTitleStyle: {
      fontWeight: 'bold',
    },
  }} >
    <Tabs.Screen
      name="index"
      options={{
        title: "Produtos",
        tabBarLabel: "Produtos",
        tabBarIcon: ({ color, size }) => (
          <MaterialIcons name="list" size={size} color={color} />
        ),
      }}
    />
    <Tabs.Screen
      name="order"
      options={{
        title: "Pedidos",
        tabBarLabel: "Pedidos",
        tabBarIcon: ({ color, size }) => (
          <MaterialIcons name="shopping-cart" size={size} color={color} />
        ),
      }}
    />
    <Tabs.Screen
      name="product"
      options={{
        href: null,
      }}
    />
      
  </Tabs>);
}