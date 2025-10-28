import { View, Text, Button } from "react-native";

type UserCardProps = {
  name: string;
  role: string;
  onPress: () => void;
};

export default function UserCard({ name, role, onPress }: UserCardProps) {
  return (
    <View
      style={{
        backgroundColor: "#f5f5f5",
        padding: 16,
        marginVertical: 10,
        borderRadius: 10,
        width: "90%",
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: "600" }}>{name}</Text>
      <Text style={{ color: "gray", marginBottom: 10 }}>{role}</Text>
      <Button title="View Profile" onPress={onPress} />
    </View>
  );
}
