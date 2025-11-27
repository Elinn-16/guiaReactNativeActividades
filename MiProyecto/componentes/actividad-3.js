import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

function Actividad3() {
  return (
    <View style={styles.container}>
    <Image
      source={require('../assets/bts.jpg')}
      style={styles.imagen}
    />

      <Text style={styles.nombre}> BTS </Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#443846ff ',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagen: {
    width: 150,
    height: 150,
    borderRadius: 75, 
    marginBottom: 15,
  },
  nombre: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000ff', 
  },
});

export default Actividad3;