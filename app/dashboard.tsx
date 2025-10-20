import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { COLORS } from "../styles/colors";
import { useRouter } from "expo-router"; 

import styles from "../styles/colordashboard";

const Dashboard = () => {
  const router = useRouter(); 

  // dummy data
  const dummyPlaylists = [
    { id: 1, title: "Chill Vibes", image: { uri: "https://picsum.photos/200?1" } },
    { id: 2, title: "Workout Beats", image: { uri: "https://picsum.photos/200?2" } },
    { id: 3, title: "Chaotic Beats", image: { uri: "https://picsum.photos/200?3" } },
  ];

  const dummyRecentPlaylists = [
    { id: 1, title: "Relax Mix", image: { uri: "https://picsum.photos/150?1" } },
    { id: 2, title: "Hip Hop Energy", image: { uri: "https://picsum.photos/150?2" } },
    { id: 3, title: "Late Night", image: { uri: "https://picsum.photos/150?3" } },
    { id: 4, title: "Road Trip", image: { uri: "https://picsum.photos/150?4" } },
  ];

  const dummyArtists = [
    { id: 1, name: "Artist 1" },
    { id: 2, name: "Artist 2" },
    { id: 3, name: "Artist 3" },
  ];

  const handleLogout = () => {
    console.log("User logged out");
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Home</Text>
        </View>

        <Text style={styles.sectionTitle}>MY PLAYLISTS</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardRow}>
          {dummyPlaylists.map((playlist) => (
            <View key={playlist.id} style={styles.card}>
              <Image source={playlist.image} style={styles.cardImage} />
              <Text style={styles.cardText}>{playlist.title}</Text>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>RECENTLY PLAYED</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardRow}>
          {dummyRecentPlaylists.map((playlist) => (
            <View key={playlist.id} style={styles.cardSmall}>
              <Image source={playlist.image} style={styles.cardSmallImage} />
            </View>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>TOP ARTISTS AND TRACKS</Text>
        <TouchableOpacity activeOpacity={0.7} style={styles.artistsAndTracksContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.topArtistsAndTracksText}>
              SEE YOUR ALL-TIME TOP ARTISTS AND TRACKS
            </Text>
          </View>

          {dummyArtists.reverse().map((artist) => (
            <View key={artist.id} style={{ width: 30 }}>
              <Image
                style={styles.topArtistAndTracksImage}
                source={{ uri: `https://picsum.photos/100?artist=${artist.id}` }}
              />
            </View>
          ))}
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>FEATURED</Text>
        <View style={styles.featuredContainer}>
          <ImageBackground
            style={styles.featuredImage}
            source={{ uri: "https://picsum.photos/400/200?featured" }}
          />
        </View>

        <Text style={styles.sectionTitle}>NEW RELEASES</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardRow}>
          {dummyPlaylists.map((playlist) => (
            <View key={playlist.id} style={styles.card}>
              <Image source={playlist.image} style={styles.cardImage} />
              <Text style={styles.cardText}>{playlist.title}</Text>
            </View>
          ))}
        </ScrollView>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity onPress={() => router.push("/login")} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Dashboard;
