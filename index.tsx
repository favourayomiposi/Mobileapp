import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>React Native Assignments</Text>

      <Link href="/ScrollView" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}> ScrollView</Text>
        </TouchableOpacity>
      </Link>

      <Link href="./FlatLists" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>FlatList</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/FlexboxLayout" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}> Flexbox</Text>
        </TouchableOpacity>
      </Link>

      <Link href="./PlatformStyling" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Platform Styling</Text>
        </TouchableOpacity>
      </Link>

      <Link href="./ThemeExample" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Design Tokens</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F2",
    justifyContent: "center",
    padding: 20,
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#222222",
  },

  button: {
    backgroundColor: "#2878D0",
    padding: 18,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});