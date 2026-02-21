import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Hola Mundo!</Text>
      <View style={styles.blox}>
        <Text>Este es un bloque</Text>
         </View>
         <button title="Presioname" onPress={() => alert('Boton presionado!')} />
      <StatusBar style="auto" />
    </View>
  );
}