import React from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";

export default function Actividad5() {
  const frases = [
  "Aunque el día sea gris",
  "tu voz siempre ilumina.",
  "Porque al final del camino,",
  "lo que salva es la ternura.",
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {frases.map((frase, index) => (
          <Text key={index} style={styles.frase}>
            {frase}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 50,
  },
  scrollContainer: {
    paddingHorizontal: 20,
  },
  frase: {
    fontSize: 18,
    marginVertical: 10,
    color: "#000000ff", 
    textAlign: "center",
  },
});