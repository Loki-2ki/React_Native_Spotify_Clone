import React, { useState } from "react";
import { 
  Text, 
  View, 
  SafeAreaView, 
  Pressable, 
  TextInput, 
  ToastAndroid, 
  ScrollView,
  KeyboardAvoidingView,
  Vibration,
  Platform
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useFonts } from "expo-font";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { COLORS } from "../styles/colors"; 
import styles from "../styles/colorlogin2";

const Login2 = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null); 

  const [fontsLoaded] = useFonts({
    "Gotham-Bold": require("../assets/fonts/Gotham-Bold.otf"),
  });

  if (!fontsLoaded) return null;

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isPasswordValid = password.trim().length >= 8;
  const isFormValid = email.trim() && password.trim() && isEmailValid && isPasswordValid;

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Vibration.vibrate(100);
      ToastAndroid.show("Please fill in all fields", ToastAndroid.SHORT);
      return;
    }

    if (!isEmailValid) {
      Vibration.vibrate(100);
      ToastAndroid.show("Invalid email format", ToastAndroid.SHORT);
      return;
    }

    if (!isPasswordValid) {
      Vibration.vibrate(100);
      ToastAndroid.show("Password must be at least 8 characters", ToastAndroid.SHORT);
      return;
    }

    ToastAndroid.show("Login successful!", ToastAndroid.SHORT);
    router.push("/dashboard");
  };

  return (
    <LinearGradient colors={[COLORS.secondary, COLORS.secondary]} style={styles.container}>
      <Pressable onPress={() => router.push("/login")}>
        <MaterialIcons name="arrow-back" size={28} color="white" style={styles.backIcon} />
      </Pressable>

     <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
        >


      <SafeAreaView>
        <Text style={styles.label}>Email or username</Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor:
                focusedInput === "email" ? COLORS.inputActive : COLORS.input,

            },
          ]}
          value={email}
          onChangeText={setEmail}
          onFocus={() => setFocusedInput("email")}
          onBlur={() => setFocusedInput(null)}
          
        />

        <Text style={styles.label}>Password</Text>
        <View
          style={[
            styles.passwordContainer,
            {
               backgroundColor:
                  focusedInput === "password" ? COLORS.inputActive : COLORS.input,
  
            },
          ]}
        >
          <TextInput
            style={[styles.input, { flex: 1, marginBottom: 0, backgroundColor: "transparent" }]}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            onFocus={() => setFocusedInput("password")}
            onBlur={() => setFocusedInput(null)}

          />
          <Pressable onPress={() => setShowPassword(!showPassword)}>
            <MaterialIcons
              name={showPassword ? "visibility" : "visibility-off"}
              size={24}
              color={COLORS.placeholder}
              style={styles.eyeIcon}
            />
          </Pressable>
        </View>

        <View style={styles.spacing} />

        <Pressable
          onPress={handleLogin}
          style={[
            styles.loginButton,
            { backgroundColor: isFormValid ? COLORS.primary : COLORS.buttonInactive },
          ]}
        >
          <Text style={styles.loginText}>Log in</Text>
        </Pressable>

        <View style={styles.smallSpacing} />

        <Pressable
          onPress={() => console.log("No Password")}
          style={styles.noPasswordButton}
        >
          <Text style={styles.noPasswordText}>Log in without password</Text>
        </Pressable>
      </SafeAreaView>
      </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

export default Login2;
