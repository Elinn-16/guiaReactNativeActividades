import { StatusBar } from 'expo-status-bar';
import { StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Actividad1 from './componentes/actividad-1';
import Actividad2 from './componentes/actividad-2';
import Actividad3 from './componentes/actividad-3';
import Actividad4 from './componentes/actividad-4';
import Actividad5 from './componentes/actividad-5';
import Actividad6 from './componentes/actividad-6';
import Actividad7 from './componentes/actividad-7';
import Actividad8 from './componentes/actividad-8';



export default function App() {
  return (
    <SafeAreaProvider>
      <ScrollView contentContainerStyle={styles.container}>
        <Actividad1 />
        <Actividad2 />
        <Actividad3 />
        <Actividad4 />
        <Actividad5 />
        <Actividad6 />
        <Actividad7 />
        <Actividad8 />
        <StatusBar style="auto" />
      </ScrollView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
});
