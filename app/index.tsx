// app/index.tsx
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ministerio de Turismo</Text>
      <Text style={styles.subtitle}>Sistema de Verificación</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => router.push("/login")}
      >
        <Text style={styles.btnText}>Ingresar (rostro)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => router.push("/register")}
      >
        <Text style={styles.btnText}>Registrarse</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1e3a8a",
  },
  title: { fontSize: 28, fontWeight: "bold", color: "#fff", marginBottom: 10 },
  subtitle: { fontSize: 18, color: "#ddd", marginBottom: 30 },
  btn: {
    backgroundColor: "#2563eb",
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    width: 250,
  },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "600" },
});
