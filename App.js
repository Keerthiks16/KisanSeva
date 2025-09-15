import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useState } from "react";
import "react-native-gesture-handler"; // Must be at the top

import AppStack from "./src/navigation/AppStack";
import LoginScreen from "./src/screens/LoginScreen";
import SignupScreen from "./src/screens/SignupScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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
            <Stack.Screen name="Login" options={{ headerShown: false }}>
              {/* Pass the login function as a prop to LoginScreen */}
              {(props) => (
                <LoginScreen {...props} onLogin={() => setIsLoggedIn(true)} />
              )}
            </Stack.Screen>
            <Stack.Screen
              name="Signup"
              options={{ headerShown: false }}
              component={SignupScreen}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
