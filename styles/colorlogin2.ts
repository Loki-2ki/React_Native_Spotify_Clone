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
  label: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    marginLeft: 18,
    marginTop: 18,
    fontFamily: "Gotham-Bold",
    
  },
  input: {
    color: "white",
    padding: 14,
    width: "90%",
    borderRadius: 3,
    marginBottom: 10,
    backgroundColor: COLORS.input,
    marginLeft: "auto",
    marginRight: "auto",
  },
  spacing: {
    height: 34,
  },
  smallSpacing: {
    height: 26,
  },
  loginButton: {
    padding: 12,
    marginLeft: "auto",
    marginRight: "auto",
    width: 100,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginVertical: 5,
    borderWidth: 0.8,
  },
  loginText: {
    fontWeight: "700",
    color: COLORS.darkText,
    fontSize: 15,
    textAlign: "center",
    flex: 1,
  },
  noPasswordButton: {
    padding: 4,
    marginLeft: "auto",
    marginRight: "auto",
    width: 150,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginVertical: 5,
    borderColor: COLORS.input,
    borderWidth: 0.8,
  },
  noPasswordText: {
    fontWeight: "700",
    color: COLORS.text,
    fontSize: 12,
    textAlign: "center",
    flex: 1,
  },
  passwordContainer: {
  borderRadius: 3,
  flexDirection: "row",
  alignItems: "center",
  width: "90%",
  alignSelf: "center",
  paddingRight: 10,
  marginBottom: 10,
},
eyeIcon: {
  marginLeft: 8,
},

});
