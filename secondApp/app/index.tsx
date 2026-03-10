import React, { useEffect, useRef } from "react";
import { Image, StyleSheet, Text, View, Animated } from "react-native";

export default function Index() {

  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>

      <Text style={styles.cardTitle}>✨ Afan Qaiser Farooqi</Text>

      <Animated.View
        style={[
          styles.card,
          { transform: [{ scale: scaleAnim }], opacity: fadeAnim },
        ]}
      >
        <Image
          source={{
            uri: "https://i.pinimg.com/474x/c8/b6/73/c8b67301512035f19e976c36b308c252.jpg",
          }}
          style={styles.image}
        />

        <Text style={styles.title}>Nature View</Text>

        <Text style={styles.description}>
          A beautiful scenic view card created with React Native animations.
        </Text>

      </Animated.View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
  },

  cardTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 25,
  },

  card: {
    width: 320,
    backgroundColor: "white",
    borderRadius: 20,
    overflow: "hidden",

    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },

    elevation: 8,
  },

  image: {
    width: "100%",
    height: 200,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
    marginHorizontal: 15,
  },

  description: {
    fontSize: 14,
    color: "#555",
    marginHorizontal: 15,
    marginBottom: 20,
    marginTop: 5,
  },
});