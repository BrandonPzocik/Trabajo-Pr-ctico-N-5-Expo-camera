import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Bienvenido" }} />
      <Stack.Screen name="register" options={{ title: "Registro Facial" }} />
      <Stack.Screen name="login" options={{ title: "Ingreso Facial" }} />
      <Stack.Screen name="panel" options={{ title: "Panel" }} />
      <Stack.Screen name="panel/productos" options={{ title: "Productos" }} />
    </Stack>
  );
}
