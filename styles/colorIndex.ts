import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  spacingTop: {
    height: 280,
  },
  spacingBottom: {
    height: 214,
  },
  icon: {
    textAlign: "center",
    marginBottom: 18,
  },
  heading: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "Gotham-Bold",
  },
  signUpButton: {
    backgroundColor: "#1fd55fff",
    padding: 12,
    marginLeft: "auto",
    marginRight: "auto",
    width: 310,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 7,
  },
  signUpText: {
    fontWeight: "800",
    color: "#121111ff",
    fontSize: 15,
  },
  loginButton: {
    backgroundColor: "#121111ff",
    padding: 13,
    marginLeft: "auto",
    marginRight: "auto",
    width: 310,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    borderColor: "#5a5858ff",
    borderWidth: 0.8,
    marginTop:1,

  },
  loginText: {
    fontWeight: "700",
    fontSize: 16,
    color: "#edeaeaff",
    textAlign: "center",
    flex: 1,
  },
});

export default styles;
