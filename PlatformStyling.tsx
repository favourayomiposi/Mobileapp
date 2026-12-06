import {View, Text, StyleSheet, Platform, StatusBar,} from "react-native";

export default function PlatformStyling() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.heading}>Platform-specific Styling</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>My Profile Card</Text>

        <Text style={styles.cardDescription}>
          This card uses different shadow properties on Android and iOS.
        </Text>

        <Text style={styles.platform}>
          Running on: {Platform.OS.toUpperCase()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F2",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#222222",
  },

  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    padding: 25,
    borderRadius: 15,

    ...Platform.select({
      ios: {
        shadowColor: "#000000",
        shadowOffset: {
          width: 0,
          height: 5,
        },
        shadowOpacity: 0.25,
        shadowRadius: 6,
      },

      android: {
        elevation: 8,
      },
    }),
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#222222",
  },

  cardDescription: {
    fontSize: 15,
    lineHeight: 23,
    color: "#555555",
    marginBottom: 20,
  },

  platform: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#2878D0",
  },
});