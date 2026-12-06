import {StyleSheet, Text, View, ScrollView, ImageBackground, TouchableOpacity, StatusBar,} from "react-native";

export default function FlexboxLayout() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >

        <ImageBackground
          source={require("../../assets/images/image.jpg")}
          style={styles.imageBackground}
          resizeMode="cover"
        >
      
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton}>
              <Text style={styles.backText}>‹</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.headlineContainer}>
            <Text style={styles.headline}>
              Creating energy hurricanes in the environment.
            </Text>
          </View>
        </ImageBackground>

        <View style={styles.article}>
          <Text style={styles.description}>
            Energy plays an important role in our everyday lives. However,
            the way energy is produced and consumed can have an impact on
            the environment.
          </Text>

          <Text style={styles.description}>
            Creating a sustainable environment requires us to explore
            cleaner energy sources and adopt better ways of using energy.
          </Text>

          <Text style={styles.description}>
            Renewable energy sources such as solar and wind power can
            help reduce environmental pollution and protect our planet.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Home</Text>
        <Text style={styles.footerText}>Energy</Text>
        <Text style={styles.footerText}>Invest</Text>
        <Text style={styles.footerText}>Feed</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111111",
  },

  scrollArea: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
  },

  imageBackground: {
    width: "100%",
    height: 550,
    justifyContent: "space-between",
  },

  header: {
    padding: 20,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  backText: {
    color: "#FFFFFF",
    fontSize: 30,
  },

  headlineContainer: {
    padding: 20,
    paddingBottom: 30,
    backgroundColor: "rgba(0,0,0,0.25)",
  },

  headline: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
    lineHeight: 38,
  },

  article: {
    padding: 20,
  },

  description: {
    color: "#FFFFFF",
    fontSize: 16,
    lineHeight: 26,
    marginBottom: 20,
  },

  footer: {
    height: 70,
    backgroundColor: "#222222",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },

  footerText: {
    color: "#FFFFFF",
    fontSize: 14,
  },
});