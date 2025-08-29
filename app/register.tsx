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
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text>Ingrese su CUIL:</Text>
      <TextInput
        style={styles.input}
        placeholder="CUIL"
        value={cuil}
        onChangeText={setCuil}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.btn} onPress={() => setShowCamera(true)}>
        <Text style={styles.btnText}>Tomar foto</Text>
      </TouchableOpacity>

      {photoUri && <Text style={{ marginVertical: 10 }}>Foto tomada ✅</Text>}

      <TouchableOpacity style={styles.btn} onPress={handleRegister}>
        <Text style={styles.btnText}>Registrar</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#000" />}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginVertical: 15,
  },
  btn: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 8,
    marginVertical: 5,
  },
  btnText: { color: "#fff", textAlign: "center" },
});
