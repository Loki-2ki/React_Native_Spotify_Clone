import { StyleSheet, Text, Image, View, SafeAreaView, Pressable } from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Entypo, MaterialIcons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { useRouter } from "expo-router"; 

import styles from "../styles/colorlogin";

import mailIcon from "../assets/images/mail.png";
import googleIcon from "../assets/images/search.png";
import fbIcon from "../assets/images/facebook.png";

const Login = () => {
  const router = useRouter(); 


  const [fontsLoaded] = useFonts({
    "Gotham-Bold": require("../assets/fonts/Gotham-Bold.otf"),
  });

  if (!fontsLoaded) return null;

  return (
    <LinearGradient colors={["#121111ff", "#121111ff"]} style={styles.container}>
      
      <Pressable onPress={() => router.push("/")}>      
        <MaterialIcons name="arrow-back" size={28} color="white" style={styles.backIcon} />
      </Pressable>

      <SafeAreaView>
        <View style={styles.spacingTop} />

        <Entypo name="spotify" size={75} color="white" style={styles.icon} />

        <Text style={styles.title}>Log in to Spotify</Text>

        <View style={styles.spacingMiddle} />

        <Pressable onPress={() => router.push("/login2")} style={styles.emailButton}>
          <Image source={mailIcon} style={styles.iconImage} />
          <Text style={styles.emailText}>Continue with email</Text>
        </Pressable>

        <Pressable onPress={() => console.log("")} style={styles.socialButton}>
          <Image source={googleIcon} style={styles.iconImageSmall} />
          <Text style={styles.socialText}>Continue with Google</Text>
        </Pressable>

        <Pressable onPress={() => console.log("")} style={styles.socialButton}>
          <Image source={fbIcon} style={styles.iconImageSmall} />
          <Text style={styles.socialText}>Continue with Facebook</Text>
        </Pressable>

        <Text style={styles.footerText}>Don't have an account?</Text>
        <Text style={styles.signUpText}>Sign up</Text>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Login;
