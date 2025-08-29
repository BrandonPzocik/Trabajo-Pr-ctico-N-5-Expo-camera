"use client";

// app/register.tsx
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import CameraCapture from "../components/CameraCapture";

export default function Register() {
  const router = useRouter();
  const [cuil, setCuil] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showCamera, setShowCamera] = useState(false);

  const handleRegister = async () => {
    if (!cuil || !photoUri) return Alert.alert("Error", "Ingrese CUIL y foto");

    setLoading(true);
    const data = new FormData();
    // @ts-ignore
    data.append("image", {
      uri: photoUri,
      name: "face.jpg",
      type: "image/jpeg",
    });
    data.append("cuil", cuil);

    try {
      const res = await fetch("https://52ve8mm1q0ra.share.zrok.io/register", {
        method: "POST",
        headers: { skip_zrok_interstitial: "true" },
        body: data,
      });
      const json = await res.json();
      console.log("Registro respuesta:", json);
      Alert.alert("Registro exitoso", json.message);
      router.push("/login");
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "No se pudo registrar");
    } finally {
      setLoading(false);
    }
  };

  if (showCamera) {
    return (
      <CameraCapture
        onCapture={(uri) => {
          setPhotoUri(uri);
          setShowCamera(false);
        }}
      />
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Registro de Usuario</Text>
        <Text style={styles.subtitle}>
          Complete los datos para crear su cuenta
        </Text>
      </View>

      <View style={styles.card}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>CUIL</Text>
          <TextInput
            style={styles.input}
            placeholder="Ingrese su CUIL"
            value={cuil}
            onChangeText={setCuil}
            keyboardType="numeric"
            placeholderTextColor="#9ca3af"
          />
        </View>

        <TouchableOpacity
          style={styles.cameraBtn}
          onPress={() => setShowCamera(true)}
        >
          <Text style={styles.cameraBtnText}>Tomar Fotografía</Text>
        </TouchableOpacity>

        {photoUri && (
          <View style={styles.photoConfirmation}>
            <Text style={styles.photoConfirmationText}>
              Fotografía capturada correctamente
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[
            styles.registerBtn,
            (!cuil || !photoUri) && styles.disabledBtn,
          ]}
          onPress={handleRegister}
          disabled={!cuil || !photoUri}
        >
          <Text style={styles.registerBtnText}>Crear Cuenta</Text>
        </TouchableOpacity>

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#3b82f6" />
            <Text style={styles.loadingText}>Procesando registro...</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 20,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: "#f9fafb",
    color: "#1f2937",
  },
  cameraBtn: {
    backgroundColor: "#10b981",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#10b981",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  cameraBtnText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
  photoConfirmation: {
    backgroundColor: "#dcfce7",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#10b981",
  },
  photoConfirmationText: {
    color: "#166534",
    fontSize: 14,
    fontWeight: "500",
  },
  registerBtn: {
    backgroundColor: "#3b82f6",
    padding: 16,
    borderRadius: 12,
    shadowColor: "#3b82f6",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  disabledBtn: {
    backgroundColor: "#9ca3af",
    shadowOpacity: 0,
    elevation: 0,
  },
  registerBtnText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
  loadingContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: "#6b7280",
  },
});
