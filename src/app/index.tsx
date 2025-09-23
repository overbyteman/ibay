import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Index() {

  function signUp() {
    router.navigate('/sign-up');
  }

  function signIn() {
    router.navigate('/(drawer)/(tabs)');
  }

  return (
    <View style={styles.container}>
      <Text>Bem-vindo ao iBuy!</Text>
      <TouchableOpacity style={styles.button} onPress={signIn}>
        <Text style={styles.label}>Entrar</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={signUp}>
        <Text style={styles.label}>Criar conta</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 32,
  },
  label: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#6200ee',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 4,

  },
});