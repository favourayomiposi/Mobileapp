import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import theme from "../theme";

export default function ThemeExample() {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerText}>My Application</Text>
      </View>

      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Design Token System</Text>

        <Text style={styles.description}>
          This card uses reusable colours, spacing, font sizes and border radius.
        </Text>
      </View>

      {/* COMPONENT 3: BUTTON */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.large,
  },

  header: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.medium,
    borderRadius: theme.borderRadius.medium,
  },

  headerText: {
    color: theme.colors.white,
    fontSize: theme.fontSizes.large,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.large,
    marginTop: theme.spacing.large,
    borderRadius: theme.borderRadius.large,
  },

  cardTitle: {
    color: theme.colors.black,
    fontSize: theme.fontSizes.large,
    fontWeight: "bold",
    marginBottom: theme.spacing.small,
  },

  description: {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.medium,
  },

  button: {
    backgroundColor: theme.colors.success,
    padding: theme.spacing.medium,
    marginTop: theme.spacing.large,
    borderRadius: theme.borderRadius.medium,
    alignItems: "center",
  },

  buttonText: {
    color: theme.colors.white,
    fontSize: theme.fontSizes.medium,
    fontWeight: "bold",
  },
});