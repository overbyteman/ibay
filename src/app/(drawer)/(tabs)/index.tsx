import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Produtos() {
  return (
    <View style={style.container}>
      <Text style={style.title}>Lista de Produtos</Text>

      <TouchableOpacity onPress={() => router.navigate("/product/7")}>
        <Text>Ir para detalhes do produto</Text>
      </TouchableOpacity>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
});
