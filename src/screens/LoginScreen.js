import { useNavigation } from "@react-navigation/native";
import { Button, Text, View } from "react-native";

export default function LoginScreen() {
  const navigation = useNavigation();
  // Dummy login function for the button
  const handleLogin = () => {
    // In a real app, you'd do auth here
    // For the prototype, we'll navigate to a function passed via props
    // This will be handled in the root navigator
  };

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl mb-4">Login Screen</Text>
      {/* This button will be hooked up in the main navigator */}
      <Button
        title="Log In"
        onPress={() => {
          /* See RootNavigator.js */
        }}
      />
      <Button
        title="Go to Sign Up"
        onPress={() => navigation.navigate("Signup")}
      />
    </View>
  );
}
