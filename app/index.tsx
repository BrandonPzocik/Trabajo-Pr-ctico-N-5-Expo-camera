"use client";

import { CameraView, useCameraPermissions } from "expo-camera";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

export default function Index() {
  const [permission, requestPermission] = useCameraPermissions();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!permission) {
    return (
      <LinearGradient colors={["#1e3a8a", "#3b82f6"]} style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Cargando permisos...</Text>
        </View>
      </LinearGradient>
    );
  }

  if (!permission.granted) {
    return (
      <LinearGradient colors={["#1e40af", "#2563eb"]} style={styles.container}>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionTitle}>Acceso a Cámara</Text>
          <Text style={styles.permissionText}>
            El Ministerio de Turismo requiere acceso a la cámara para
            verificación de identidad
          </Text>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={requestPermission}
          >
            <Text style={styles.buttonText}>Conceder Permisos</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    );
  }

  const handleFakeFaceRecognition = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsLoggedIn(true);
      setShowCamera(false);
    }, 2000);
  };

  if (isLoading) {
    return (
      <LinearGradient colors={["#1e40af", "#1d4ed8"]} style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.loadingText}>Verificando identidad...</Text>
        </View>
      </LinearGradient>
    );
  }

  if (isLoggedIn) {
    return (
      <LinearGradient colors={["#065f46", "#059669"]} style={styles.container}>
        <View style={styles.successContainer}>
          <Text style={styles.successTitle}>Acceso Autorizado</Text>
          <Text style={styles.successText}>
            Verificación biométrica completada exitosamente
          </Text>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => {
              setIsLoggedIn(false);
              setShowCamera(false);
            }}
          >
            <Text style={styles.buttonText}>Cerrar Sesión</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={["#1e3a8a", "#1e40af"]} style={styles.container}>
      {showCamera ? (
        <View style={styles.cameraContainer}>
          <Text style={styles.cameraTitle}>Verificación Biométrica</Text>
          <View style={styles.cameraWrapper}>
            <CameraView style={styles.camera} facing="front" />
            <View style={styles.cameraOverlay}>
              <View style={styles.faceFrame} />
            </View>
          </View>
          <Text style={styles.instructionText}>
            Posicione su rostro dentro del marco de verificación
          </Text>
          <TouchableOpacity
            style={styles.scanButton}
            onPress={handleFakeFaceRecognition}
          >
            <Text style={styles.buttonText}>Iniciar Verificación</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => setShowCamera(false)}
          >
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>Ministerio de Turismo</Text>
          <Text style={styles.welcomeSubtitle}>
            Sistema de Verificación Biométrica
          </Text>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => setShowCamera(true)}
          >
            <Text style={styles.buttonText}>
              Iniciar Verificación de Identidad
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  // Loading styles
  loadingContainer: {
    alignItems: "center",
    padding: 40,
  },
  loadingText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 15,
  },

  // Permission styles
  permissionContainer: {
    alignItems: "center",
    padding: 40,
    backgroundColor: "rgba(30, 64, 175, 0.2)",
    borderRadius: 15,
    margin: 20,
    borderWidth: 2,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  permissionTitle: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  permissionText: {
    color: "#e5e7eb",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 22,
    opacity: 0.9,
  },

  // Success styles
  successContainer: {
    alignItems: "center",
    padding: 40,
    backgroundColor: "rgba(6, 95, 70, 0.2)",
    borderRadius: 15,
    margin: 20,
    borderWidth: 2,
    borderColor: "rgba(5, 150, 105, 0.3)",
  },
  successTitle: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  successText: {
    color: "#e5e7eb",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    opacity: 0.9,
  },

  // Welcome styles
  welcomeContainer: {
    alignItems: "center",
    padding: 40,
  },
  welcomeTitle: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  welcomeSubtitle: {
    color: "#e5e7eb",
    fontSize: 18,
    marginBottom: 40,
    textAlign: "center",
    opacity: 0.8,
  },

  // Camera styles
  cameraContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  cameraTitle: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },
  cameraWrapper: {
    position: "relative",
    borderRadius: 15,
    overflow: "hidden",
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#3b82f6",
  },
  camera: {
    width: width * 0.8,
    height: height * 0.5,
  },
  cameraOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  faceFrame: {
    width: 200,
    height: 250,
    borderWidth: 4,
    borderColor: "#60a5fa",
    borderRadius: 100,
    backgroundColor: "transparent",
  },
  instructionText: {
    color: "#e5e7eb",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    opacity: 0.9,
  },

  // Button styles
  primaryButton: {
    backgroundColor: "#1d4ed8",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 8,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  secondaryButton: {
    backgroundColor: "#374151",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#6b7280",
  },
  scanButton: {
    backgroundColor: "#1d4ed8",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 8,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cancelButton: {
    backgroundColor: "transparent",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(156, 163, 175, 0.3)",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  cancelButtonText: {
    color: "#d1d5db",
    fontSize: 14,
    textAlign: "center",
    opacity: 0.8,
  },
});
