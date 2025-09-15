import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// A custom reusable component for text inputs
const FormInput = ({ label, icon, placeholder, isPassword, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputWrapper}>
        <MaterialCommunityIcons
          name={icon}
          size={20}
          color="#a0a0a0"
          style={styles.inputIcon}
        />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#a0a0a0"
          secureTextEntry={isPassword && !showPassword}
          {...props}
        />
        {isPassword && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <MaterialCommunityIcons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={20}
              color="#a0a0a0"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

// A custom reusable component to simulate a dropdown/picker
const FormPicker = ({ label, icon, value, onPress }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.inputLabel}>{label}</Text>
    <TouchableOpacity style={styles.inputWrapper} onPress={onPress}>
      <MaterialCommunityIcons
        name={icon}
        size={20}
        color="#a0a0a0"
        style={styles.inputIcon}
      />
      <Text style={styles.pickerText}>{value}</Text>
      <MaterialCommunityIcons
        name="chevron-down"
        size={20}
        color="#a0a0a0"
        style={styles.pickerIcon}
      />
    </TouchableOpacity>
  </View>
);

export default function SignupScreen() {
  const navigation = useNavigation();
  const [agreed, setAgreed] = useState(false);

  // Dummy signup function
  const handleSignUp = () => {
    if (!agreed) {
      alert("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }
    console.log("Creating account...");
    // In a real app, you would navigate after successful account creation
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Logo */}
        <Image
          source={{ uri: "https://i.imgur.com/2sR22lC.png" }}
          style={styles.logo}
        />

        {/* Header Text */}
        <Text style={styles.title}>
          Join Smart <Text style={styles.titleHighlight}>Agriculture</Text>
        </Text>
        <Text style={styles.subtitle}>
          Start your journey towards smarter farming with AI-powered insights
        </Text>

        {/* Form */}
        <View style={styles.form}>
          <View style={styles.row}>
            <FormInput
              label="First Name *"
              icon="account-outline"
              placeholder="John"
            />
            <FormInput
              label="Last Name *"
              icon="account-outline"
              placeholder="Doe"
            />
          </View>
          <FormInput
            label="Email Address *"
            icon="email-outline"
            placeholder="john@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <FormInput
            label="Phone Number"
            icon="phone-outline"
            placeholder="+1 (555) 123-4567"
            keyboardType="phone-pad"
          />
          <View style={styles.row}>
            <FormPicker
              label="Farm Size (acres) *"
              icon="texture-box"
              value="Select farm size"
              onPress={() => alert("Farm Size Picker")}
            />
            <FormPicker
              label="Primary Crop Type *"
              icon="sprout-outline"
              value="Select crop type"
              onPress={() => alert("Crop Type Picker")}
            />
          </View>
          <View style={styles.row}>
            <FormInput
              label="Password *"
              icon="lock-outline"
              placeholder="Enter password"
              isPassword={true}
            />
            <FormInput
              label="Confirm Password *"
              icon="lock-outline"
              placeholder="Confirm password"
              isPassword={true}
            />
          </View>
        </View>

        {/* Terms and Conditions Checkbox */}
        <View style={styles.checkboxContainer}>
          <TouchableOpacity
            style={styles.checkbox}
            onPress={() => setAgreed(!agreed)}
          >
            {agreed && (
              <MaterialCommunityIcons name="check" size={18} color="#1C2A2D" />
            )}
          </TouchableOpacity>
          <Text style={styles.checkboxLabel}>
            I agree to the <Text style={styles.linkText}>Terms of Service</Text>{" "}
            and <Text style={styles.linkText}>Privacy Policy</Text>
          </Text>
        </View>

        {/* Create Account Button */}
        <TouchableOpacity onPress={handleSignUp} style={styles.createButton}>
          <MaterialCommunityIcons name="check" size={24} color="white" />
          <Text style={styles.createButtonText}>Create Account</Text>
        </TouchableOpacity>

        {/* Go Back to Login */}
        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text style={styles.linkText}>Login</Text>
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
  },
  scrollContent: {
    paddingVertical: 40,
  },
  logo: {
    width: 60,
    height: 60,
    resizeMode: "contain",
    alignSelf: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginTop: 15,
  },
  titleHighlight: {
    color: "#22C55E",
  },
  subtitle: {
    fontSize: 16,
    color: "#a0a0a0",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 30,
  },
  form: {
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
  },
  inputGroup: {
    marginBottom: 20,
  },
  "row .inputGroup": {
    // This is a conceptual representation
    width: "80%",
  },
  inputLabel: {
    fontSize: 14,
    color: "white",
    marginBottom: 8,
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
  pickerText: {
    flex: 1,
    color: "#a0a0a0", // Placeholder color for picker
    fontSize: 16,
  },
  pickerIcon: {
    marginLeft: "auto",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: "#22C55E",
    borderRadius: 5,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#22C55E",
  },
  checkboxLabel: {
    color: "white",
    fontSize: 14,
    flex: 1, // Allow text to wrap
  },
  linkText: {
    color: "#22C55E",
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
  createButton: {
    backgroundColor: "#22C55E",
    borderRadius: 10,
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  createButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 10,
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 30,
  },
  loginText: {
    color: "white",
    fontSize: 14,
    marginRight: 5,
  },
});

// A small hack to apply width to inputs inside a row
styles["row .inputGroup"] = { width: "48%" };
const originalInputGroup = styles.inputGroup;
const originalRow = styles.row;

// We apply this logic manually in the JSX for React Native
const Row = ({ children }) => (
  <View style={originalRow}>
    {React.Children.map(children, (child) =>
      React.cloneElement(child, {
        style: [child.props.style, { width: "48%" }],
      })
    )}
  </View>
);
