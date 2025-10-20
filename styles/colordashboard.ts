import { StyleSheet } from "react-native";
import { COLORS } from "./colors";

const FONTS = {
  h3: { fontSize: 18, fontWeight: "bold" },
  body: { fontSize: 14 },
};

const SIZES = {
  padding: 16,
  paddingTop: 50,
  paddingBottom: 30,
};

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondary,
    paddingTop: SIZES.paddingTop,
  },
  header: {
    padding: SIZES.padding,
    alignItems: "center",
  },
  headerText: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "bold",
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: SIZES.padding,
    marginTop: 20,
    marginBottom: 10,
  },
  cardRow: {
    flexDirection: "row",
    paddingHorizontal: SIZES.padding,
  },
  card: {
    marginRight: 12,
    width: 120,
  },
  cardImage: {
    width: "100%",
    height: 120,
    borderRadius: 12,
  },
  cardText: {
    color: COLORS.text,
    marginTop: 5,
    textAlign: "center",
  },
  cardSmall: {
    marginRight: 10,
    width: 90,
  },
  cardSmallImage: {
    width: "100%",
    height: 90,
    borderRadius: 12,
  },
  buttonText: {
    color: COLORS.text,
    fontWeight: "bold",
  },
  artistsAndTracksContainer: {
    backgroundColor: COLORS.input,
    padding: 15,
    borderRadius: 20,
    marginHorizontal: SIZES.padding,
    flexDirection: "row-reverse",
    alignItems: "center",
  },
  topArtistsAndTracksText: {
    color: COLORS.text,
    marginBottom: 10,
    textAlign: "right",
    marginLeft: 11,
  },
  textContainer: {
    paddingLeft: 20,
    paddingRight: 80,
    flex: 1,
  },
  topArtistAndTracksImage: {
    height: 120,
    width: 60,
    borderRadius: 15,
    marginLeft: 10,
  },
  featuredContainer: {
    alignItems: "center",
    marginTop: 10,
  },
  featuredImage: {
    width: "90%",
    height: 200,
    borderRadius: 20,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  featuredButton: {
    backgroundColor: COLORS.secondary,
    borderColor: COLORS.text,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
    footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.secondary,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    borderTopWidth: 1,
  },
  logoutButton: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 25,
    borderWidth: 1,
  },
  logoutText: {
    color: COLORS.text,
    fontWeight: "bold",
    fontSize: 16,
  },

});
