import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useState } from "react";
import { Button, View } from "react-native";
import "react-native-gesture-handler"; // Must be at the top

import AppStack from "./src/navigation/AppStack";
import LoginScreen from "./src/screens/LoginScreen";
import SignupScreen from "./src/screens/SignupScreen";

import "./global.css";

const Stack = createNativeStackNavigator();

export default function App() {
  // Simple state for auth. In a real app, you'd use Context or a state manager.
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // A component just for the login screen to pass down the setIsLoggedIn function
  const AppLoginScreen = () => (
    <View style={{ flex: 1 }}>
      <LoginScreen />
      {/* This is a simplified way to handle login for the prototype */}
      <View style={{ padding: 20 }}>
        <Button title="DEMO: Force Login" onPress={() => setIsLoggedIn(true)} />
      </View>
    </View>
  );

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {isLoggedIn ? (
          // If logged in, show the main app stack
          <Stack.Screen
            name="MainApp"
            component={AppStack}
            options={{ headerShown: false }}
          />
        ) : (
          // If not logged in, show the auth screens
          <>
            <Stack.Screen
              name="Login"
              component={AppLoginScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen name="Signup" component={SignupScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
