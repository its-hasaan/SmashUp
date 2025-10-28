import { View, Text, Button, ScrollView  } from "react-native";
import { Link } from "expo-router";
import UserCard from "../components/UserCard";
import { router } from "expo-router";

export default function Home() {
  
  const users = [
    { name: "Ali", role: "Developer" },
    { name: "Sara", role: "Designer" },
    { name: "Omar", role: "Manager" },
  ];

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 20,
      }}
    >
      {users.map((user, index) => (
        <UserCard
          key={index}
          name={user.name}
          role={user.role}
          onPress={() =>
            router.push({ pathname: "/dashboard", params: { name: user.name } })
          }
        />
      ))}
    </ScrollView>
  );
}

