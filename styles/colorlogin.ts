import { StyleSheet } from "react-native";
import { COLORS } from "./colors"; 


export default StyleSheet.create({
  container: {
    flex: 1,
  },
  backIcon: {
    marginTop: 50,
    marginLeft: 15,
  },
  spacingTop: {
    height: 155,
  },
  icon: {
    textAlign: "center",
  },
  title: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 16,
    fontFamily: "Gotham-Bold",
  },
  spacingMiddle: {
    height: 180,
  },
  emailButton: {
    backgroundColor: COLORS.background,
    padding: 10,
    marginLeft: "auto",
    marginRight: "auto",
    width: 310,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 5,
    flexDirection: "row",
  },
  iconImage: {
    width: 22,
    height: 24,
    marginLeft: 10,
  },
  emailText: {
    fontWeight: "700",
    color: "black",
    textAlign: "center",
    fontSize: 16,
    flex: 1,
    marginRight: 20,
  },
  socialButton: {
    backgroundColor: COLORS.secondary,
    padding: 12,
    marginLeft: "auto",
    marginRight: "auto",
    width: 310,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginVertical: 5,
    borderColor: COLORS.border2,
    borderWidth: 0.8,
  },
  iconImageSmall: {
    width: 20,
    height: 20,
    marginLeft: 10,
  },
  socialText: {
    fontWeight: "700",
    fontSize: 15,
    color: COLORS.text2,
    textAlign: "center",
    flex: 1,
    marginRight: 20,
  },
  footerText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    marginTop: 24,
  },
  signUpText: {
    fontWeight: "bold",
    fontSize: 16,
    color: COLORS.text3,
    textAlign: "center",
    marginTop: 14,
  },
});
