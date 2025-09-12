"use client";

import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>MINISTERIO DE TURISMO</Text>
        <Text style={styles.subtitle}>SISTEMA DE VERIFICACIÓN</Text>
        <Text style={styles.description}>
          Acceso seguro con reconocimiento facial
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.btn, styles.primaryBtn]}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.primaryBtnText}>INGRESAR</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.secondaryBtn]}
          onPress={() => router.push("/register")}
        >
          <Text style={styles.secondaryBtnText}>REGISTRARSE</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>VERIFICACIÓN BIOMÉTRICA SEGURA</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  header: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },
  logoPlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: "#1e40af",
    borderRadius: 8, // Made more angular instead of circular
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#1e40af",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoText: {
    fontSize: 32,
  },
  title: {
    fontSize: 28, // Slightly smaller but bolder
    fontWeight: "900", // Made even bolder
    color: "#f8fafc",
    marginBottom: 8,
    textAlign: "center",
    letterSpacing: 2, // Increased letter spacing for more masculine feel
  },
  subtitle: {
    fontSize: 18,
    color: "#cbd5e1",
    marginBottom: 12,
    fontWeight: "700", // Made bolder
    textAlign: "center",
    letterSpacing: 1, // Added letter spacing
  },
  description: {
    fontSize: 16,
    color: "#94a3b8",
    textAlign: "center",
    lineHeight: 24,
    fontWeight: "500", // Made slightly bolder
  },
  buttonContainer: {
    paddingHorizontal: 8,
    gap: 16,
  },
  btn: {
    paddingVertical: 20, // Made buttons taller
    paddingHorizontal: 24,
    borderRadius: 8, // Made more angular
    alignItems: "center",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25, // Increased shadow for more depth
    shadowRadius: 8,
    elevation: 8,
  },
  primaryBtn: {
    backgroundColor: "#1e40af",
    shadowColor: "#1e40af",
    borderWidth: 2,
    borderColor: "#3730a3",
  },
  secondaryBtn: {
    backgroundColor: "#374151",
    borderWidth: 2,
    borderColor: "#6b7280",
    shadowColor: "#000",
  },
  primaryBtnText: {
    color: "#ffffff",
    fontSize: 16, // Slightly smaller but bolder
    fontWeight: "800", // Made bolder
    letterSpacing: 1.5, // Increased letter spacing
  },
  secondaryBtnText: {
    color: "#f3f4f6",
    fontSize: 16,
    fontWeight: "700", // Made bolder
    letterSpacing: 1.5, // Increased letter spacing
  },
  footer: {
    paddingTop: 32,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12, // Made smaller
    color: "#64748b",
    textAlign: "center",
    fontWeight: "600", // Made bolder
    letterSpacing: 1, // Added letter spacing
  },
});
