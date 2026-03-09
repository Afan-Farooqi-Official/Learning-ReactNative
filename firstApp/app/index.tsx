import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";

export default function Index() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Welcome Back</Text>
          <Text style={styles.name}>Afan Farooqi 👋</Text>
        </View>

        <Image
          source={{ uri: "https://i.pravatar.cc/100" }}
          style={styles.avatar}
        />
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>24</Text>
          <Text style={styles.statLabel}>Notes</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Downloads</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>5</Text>
          <Text style={styles.statLabel}>Uploads</Text>
        </View>
      </View>

      {/* Section Title */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>

      {/* Feature Cards */}
      <View style={styles.grid}>
        <TouchableOpacity style={styles.card}>
          <Text style={styles.icon}>📚</Text>
          <Text style={styles.cardText}>Browse Notes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.icon}>⬆️</Text>
          <Text style={styles.cardText}>Upload Notes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.icon}>📄</Text>
          <Text style={styles.cardText}>Note Details</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.icon}>⬇️</Text>
          <Text style={styles.cardText}>Downloads</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
  },

  header: {
    marginTop: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  welcome: {
    color: "#94a3b8",
    fontSize: 16,
  },

  name: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },

  statCard: {
    backgroundColor: "#1e293b",
    width: "30%",
    padding: 18,
    borderRadius: 14,
    alignItems: "center",
    elevation: 6,
  },

  statNumber: {
    color: "#38bdf8",
    fontSize: 22,
    fontWeight: "bold",
  },

  statLabel: {
    color: "#94a3b8",
    marginTop: 5,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
    marginTop: 35,
    marginBottom: 15,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#1e293b",
    padding: 25,
    borderRadius: 18,
    marginBottom: 20,
    alignItems: "center",
    elevation: 6,
  },

  icon: {
    fontSize: 32,
    marginBottom: 10,
  },

  cardText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});