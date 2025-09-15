import { useNavigation } from "@react-navigation/native";
import { Button, Text, View } from "react-native";

export default function SignupScreen() {
  const navigation = useNavigation();
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl mb-4">Signup Screen</Text>
      <Button
        title="Go Back to Login"
        onPress={() => navigation.navigate("Login")}
      />
    </View>
  );
}
