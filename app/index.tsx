import { StyleSheet, Text, View, SafeAreaView, Pressable } from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Entypo } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { useRouter } from "expo-router"; 
import styles from "../styles/colorIndex";

const Index = () => {
  const router = useRouter(); 

  
  const [fontsLoaded] = useFonts({
    "Gotham-Bold": require("../assets/fonts/Gotham-Bold.otf"),
  });

  if (!fontsLoaded) return null;

  return (
    <LinearGradient colors={["#121111ff", "#121111ff"]} style={{ flex: 1 }}>
      <SafeAreaView>
        <View style={styles.spacingTop} />
        <Entypo style={styles.icon} name="spotify" size={75} color="white" />
        <Text style={styles.heading}>Millions of songs.</Text>
        <Text style={styles.heading}>Free on Spotify.</Text>

        <View style={styles.spacingBottom} />
        
        <Pressable onPress={() => console.log("")} style={styles.signUpButton}>
          <Text style={styles.signUpText}>Sign up for free</Text>
        </Pressable>

        <Pressable onPress={() => router.push("/login")} style={styles.loginButton}>
          <Text style={styles.loginText}>Log in</Text>
        </Pressable>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Index;
