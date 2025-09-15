import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react"; // Added React import
import {
  // Removed Image from here as it's no longer needed for the logo
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen({ onLogin }) {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    console.log("Login button pressed, triggering state change in App.js");
    if (onLogin) {
      onLogin();
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Replaced Image with MaterialCommunityIcons */}
        <View style={styles.logoContainer}>
          <MaterialCommunityIcons name="leaf" size={60} color="#22C55E" />
        </View>

        {/* Welcome Text */}
        <Text style={styles.welcomeText}>
          Welcome <Text style={styles.welcomeTextHighlight}>Back</Text>
        </Text>

        {/* Email Input */}
        <Text style={styles.inputLabel}>Email Address</Text>
        <View style={styles.inputWrapper}>
          <MaterialCommunityIcons
            name="email-outline"
            size={20}
            color="#a0a0a0"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#a0a0a0"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* Password Input */}
        <Text style={styles.inputLabel}>Password</Text>
        <View style={styles.inputWrapper}>
          <MaterialCommunityIcons
            name="lock-outline"
            size={20}
            color="#a0a0a0"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#a0a0a0"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.passwordToggle}
          >
            <MaterialCommunityIcons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={20}
              color="#a0a0a0"
            />
          </TouchableOpacity>
        </View>

        {/* Forgot Password */}
        <TouchableOpacity style={styles.forgotPasswordButton}>
          <Text style={styles.forgotPasswordText}>Forgot password?</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity onPress={handleLogin} style={styles.loginButton}>
          <MaterialCommunityIcons name="arrow-right" size={24} color="white" />
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        {/* OR divider */}
        <Text style={styles.orText}>Or continue with</Text>

        {/* Social Login Buttons */}
        <View style={styles.socialButtonsContainer}>
          <TouchableOpacity style={styles.socialButton}>
            <MaterialCommunityIcons name="google" size={24} color="#a0a0a0" />
            <Text style={styles.socialButtonText}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <MaterialCommunityIcons name="facebook" size={24} color="#a0a0a0" />
            <Text style={styles.socialButtonText}>Facebook</Text>
          </TouchableOpacity>
        </View>

        {/* Sign Up Link */}
        <View style={styles.signUpContainer}>
          <Text style={styles.signUpText}>Don't have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
            <Text style={styles.signUpLink}>Create Account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1C2A2D",
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 40,
  },
  logoContainer: {
    // Styling for the container around the leaf icon if needed
    alignSelf: "center",
    marginBottom: 20,
    // You can add a subtle shadow or a background here for a "shiny" effect
    // backgroundColor: 'rgba(34, 197, 94, 0.1)', // Light green background
    // borderRadius: 40, // Make it circular
    // padding: 10,
    // shadowColor: '#22C55E', // Green shadow
    // shadowOffset: { width: 0, height: 0 },
    // shadowOpacity: 0.8,
    // shadowRadius: 10,
    // elevation: 5, // Android shadow
  },
  // Removed the 'logo' style as it's no longer an Image
  // logo: {
  //   width: 80,
  //   height: 80,
  //   resizeMode: "contain",
  //   alignSelf: "center",
  //   marginBottom: 20,
  // },
  welcomeText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 30,
  },
  welcomeTextHighlight: {
    color: "#22C55E",
  },
  inputLabel: {
    fontSize: 16,
    color: "white",
    marginBottom: 8,
    marginTop: 15,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2e3b42",
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 50,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: "white",
    fontSize: 16,
  },
  passwordToggle: {
    padding: 5,
  },
  forgotPasswordButton: {
    alignSelf: "flex-end",
    marginTop: 10,
    marginBottom: 30,
  },
  forgotPasswordText: {
    color: "#22C55E",
    fontSize: 14,
    fontWeight: "bold",
  },
  loginButton: {
    backgroundColor: "#22C55E",
    borderRadius: 10,
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 25,
  },
  loginButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 10,
  },
  orText: {
    color: "#a0a0a0",
    textAlign: "center",
    marginBottom: 25,
    fontSize: 14,
  },
  socialButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 50,
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2e3b42",
    borderRadius: 10,
    height: 50,
    flex: 1,
    marginHorizontal: 5,
    justifyContent: "center",
  },
  socialButtonText: {
    color: "white",
    fontSize: 16,
    marginLeft: 10,
  },
  signUpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  signUpText: {
    color: "white",
    fontSize: 14,
  },
  signUpLink: {
    color: "#22C55E",
    fontSize: 14,
    fontWeight: "bold",
    marginLeft: 5,
  },
});
