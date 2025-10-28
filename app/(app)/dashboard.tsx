import { View, Text, Button } from "react-native";
import { Link } from "expo-router";

export default function Home() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22 }}>Dashboard</Text>
      <Link href="./index" asChild>
        <Button title="Go to Home" />
      </Link>
    </View>
  );
}
