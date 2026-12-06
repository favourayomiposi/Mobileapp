import {Image, StyleSheet, Text, View, ScrollView, Button,} from "react-native";

export default function Index() {
  const data = Array.from(
    { length: 1000 },
    (_, index) => index + 1
  );

  return (
    <View style={styles.container}>

      {/* Top section */}
      <Image
        source={require("../../assets/images/image.jpg")}
        style={styles.img1}
      />


      {/* Scrollable list */}
      <ScrollView style={styles.scroll}>
        {data.map((item) => (
          <View key={item} style={styles.item}>
            <Text style={styles.text}>
              Item {item}
            </Text>
          </View>
        ))}
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 10,
  },

  img1: {
    width: 100,
    height: 100,
    resizeMode: "cover",
    alignSelf: "center",
  },

  txt: {
    fontSize: 20,
    textAlign: "center",
    margin: 10,
  },

  button: {
    margin: 10,
  },

  scroll: {
    flex: 1,
  },

  item: {
    padding: 20,
    margin: 5,
    backgroundColor: "#E5E5E5",
    borderRadius: 8,
  },

  text: {
    fontSize: 16,
    color: "#222222",
  },
});