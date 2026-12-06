import React, { useState } from "react";
import { Image, StyleSheet, Text, View, ScrollView, Pressable, Button } from "react-native";

import ScrollViewList from "./ScrollView";
import FlatListExample from "./FlatLists";

export default function ListPerformance() {

  const [selectedList, setSelectedList] =
    useState("ScrollView");

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        List Performance Test
      </Text>

      <View style={styles.buttons}>

        <Pressable
          style={[
            styles.button,
            selectedList === "ScrollView" &&
              styles.activeButton,
          ]}
          onPress={() => setSelectedList("ScrollView")}
        >
          <Text style={styles.buttonText}>
            ScrollView
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.button,
            selectedList === "FlatList" &&
              styles.activeButton,
          ]}
          onPress={() => setSelectedList("FlatList")}
        >
          <Text style={styles.buttonText}>
            FlatList
          </Text>
        </Pressable>

      </View>

      {selectedList === "ScrollView" ? (
        <ScrollViewList />
      ) : (
        <FlatListExample />
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 40,
  },

  heading: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
  },

  button: {
    padding: 12,
    backgroundColor: "#DDDDDD",
    borderRadius: 8,
  },

  activeButton: {
    backgroundColor: "#6200EE",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});