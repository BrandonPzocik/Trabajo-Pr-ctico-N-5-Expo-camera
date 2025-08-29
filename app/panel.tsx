// app/panel.tsx

import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Panel() {
  const { cuil } = useLocalSearchParams<{ cuil: string }>();
  const router = useRouter();

  const handleLogout = () => {
    // Simplemente redirige al inicio
    router.push("/");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Panel de Usuario</Text>
      <Text style={styles.subtitle}>CUIL reconocido: {cuil}</Text>

      <TouchableOpacity style={styles.btn} onPress={handleLogout}>
        <Text style={styles.btnText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  subtitle: { fontSize: 20, marginBottom: 30 },
  btn: { backgroundColor: "#2563eb", padding: 15, borderRadius: 8, width: 200 },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "600" },
});
