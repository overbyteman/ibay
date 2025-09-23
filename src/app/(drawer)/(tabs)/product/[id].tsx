import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Product() {
  const { id } = useLocalSearchParams();

  return (
    <View style={style.container}>
      <Text style={style.title}>Detalhes do Produto
      </Text>
    <Text>ID: {id}</Text>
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
