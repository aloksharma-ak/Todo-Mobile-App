import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Header({
  onClearAll,
  disabled,
}: {
  onClearAll?: () => void;
  disabled?: boolean;
}) {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={"#007aff"} barStyle={"light-content"} />
      <Text style={styles.title}>My Todo</Text>
      <TouchableOpacity
        onPress={onClearAll}
        disabled={disabled}
        style={[styles.clearBtn, disabled && { opacity: 0.4 }]}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="trash-outline" size={22} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#007aff",
    height: 120,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    textAlign: "center",
    fontSize: 26,
    color: "white",
    fontWeight: "bold",
  },
  clearBtn: {
    position: "absolute",
    right: 16,
    top: 56,
    padding: 6,
  },
});
