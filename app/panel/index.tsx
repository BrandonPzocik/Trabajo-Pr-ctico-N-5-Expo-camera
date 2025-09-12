import { useRouter } from "expo-router";
import { Button, View } from "react-native";

export default function Panel() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button
        title="Gestionar Productos"
        onPress={() => router.push("./productos")}
      />
    </View>
  );
}
