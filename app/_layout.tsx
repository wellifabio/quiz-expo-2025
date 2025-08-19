import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  faixa: {
    backgroundColor: "#860",
  },
  texto: {
    color: "#fff",
  },
});

export default function Layout() {
  return <Stack
    screenOptions={{
      headerStyle: styles.faixa,
      headerTitleStyle: styles.texto,
    }}
  >
    <Stack.Screen name="index" options={{ title: "Quiz - Desafie sua mente" }} />
    <Stack.Screen name="questions" options={{ title: "Questões" }} />
    <Stack.Screen name="results" options={{ title: "Resultado" }} />

  </Stack>;
}