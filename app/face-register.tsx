import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { ActivityIndicator, Alert, View } from "react-native";
import CameraCapture from "../components/CameraCapture";

export default function FaceRegister() {
  const [loading, setLoading] = useState(false);

  const handleCapture = async (uri: string) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("cuil", "20123456789"); // ⚠️ reemplazar con CUIL real
      formData.append("image", {
        uri,
        name: "face.jpg",
        type: "image/jpeg",
      } as any);

      const res = await fetch("https://52ve8mm1q0ra.share.zrok.io/register", {
        method: "POST",
        headers: {
          skip_zrok_interstitial: "true",
        },
        body: formData,
      });

      if (res.ok) {
        await AsyncStorage.setItem("faceRegistered", "true");
        Alert.alert("✅ Éxito", "Rostro registrado correctamente");
      } else {
        Alert.alert("❌ Error", "No se pudo registrar el rostro");
      }
    } catch (err) {
      Alert.alert("❌ Error", "Problema de red");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {loading ? (
        <ActivityIndicator size="large" color="#000" />
      ) : (
        <CameraCapture onCapture={handleCapture} />
      )}
    </View>
  );
}
