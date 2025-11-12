import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

export default function ActionButton({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Ionicons name="add" style={styles.icon} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#007aff",
    width: 88,
    height: 88,
    borderRadius: 80,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 53,
    right: 24,
  },
  icon: {
    fontSize: 40,
    color: "#fff",
  },
});
