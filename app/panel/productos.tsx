// app/panel/productos.tsx
import { BarCodeScanner } from "expo-barcode-scanner";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  FlatList,
  Text,
  View,
} from "react-native";

interface Producto {
  id: string;
  nombre: string;
  descripcion?: string;
}

export default function Productos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [escaneando, setEscaneando] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    setEscaneando(false);

    if (productos.find((p) => p.id === data)) {
      Alert.alert("Error", "Producto ya registrado");
      return;
    }

    setCargando(true);
    setTimeout(() => {
      setProductos((prev) => [
        ...prev,
        { id: data, nombre: `Producto ${prev.length + 1}` },
      ]);
      setCargando(false);
      Alert.alert("Éxito", "Producto agregado correctamente");
    }, 500);
  };

  const eliminarProducto = (id: string) => {
    setProductos((prev) => prev.filter((p) => p.id !== id));
    Alert.alert("Éxito", "Producto eliminado");
  };

  const modificarProducto = (id: string) => {
    const producto = productos.find((p) => p.id === id);
    if (!producto) return;

    Alert.prompt(
      "Modificar Producto",
      "Ingresa un nuevo nombre",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Guardar",
          onPress: (nuevoNombre) => {
            if (!nuevoNombre) return;
            setProductos((prev) =>
              prev.map((p) => (p.id === id ? { ...p, nombre: nuevoNombre } : p))
            );
            Alert.alert("Éxito", "Producto modificado");
          },
        },
      ],
      "plain-text",
      producto.nombre
    );
  };

  if (hasPermission === null)
    return <Text>Solicitando permiso de cámara...</Text>;
  if (hasPermission === false)
    return <Text>No se tiene acceso a la cámara</Text>;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="Escanear Producto" onPress={() => setEscaneando(true)} />

      {escaneando && (
        <BarCodeScanner
          onBarCodeScanned={handleBarCodeScanned}
          style={{ flex: 1, marginVertical: 20 }}
        />
      )}

      {cargando && <ActivityIndicator size="large" color="#0000ff" />}

      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              marginVertical: 5,
              padding: 10,
              borderWidth: 1,
              borderRadius: 5,
            }}
          >
            <Text>{item.nombre}</Text>
            <Text>ID: {item.id}</Text>
            <Button
              title="Modificar"
              onPress={() => modificarProducto(item.id)}
            />
            <Button
              title="Eliminar"
              onPress={() => eliminarProducto(item.id)}
            />
          </View>
        )}
      />
    </View>
  );
}
