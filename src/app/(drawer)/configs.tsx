import { StyleSheet, Text, View } from "react-native";

export default function Configs() {
  return (
    <View style={style.container}>
      <Text style={style.title}>Tela de Configurações</Text>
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
