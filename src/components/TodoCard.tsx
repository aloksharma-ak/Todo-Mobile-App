import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  id: string;
  title: string;
  time: string;
  isCompleted: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TodoCard({
  id,
  title,
  time,
  isCompleted,
  onToggle,
  onDelete,
}: Props) {
  const [localCompleted, setLocalCompleted] = useState(isCompleted);

  const handleToggle = () => {
    setLocalCompleted((s) => !s);
    onToggle(id);
  };

  const confirmDelete = () => {
    Alert.alert("Delete Todo", "Are you sure you want to delete this todo?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => onDelete(id) },
    ]);
  };

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.8}
      onPress={handleToggle}
    >
      <View style={styles.todoContainer}>
        <MaterialIcons
          name={localCompleted ? "radio-button-on" : "radio-button-off"}
          size={24}
          color={localCompleted ? "#333" : "black"}
        />
        <Text style={[localCompleted ? styles.inActiveTitle : styles.title]}>
          {title}
        </Text>
      </View>

      <View style={styles.right}>
        <Text
          style={[
            localCompleted ? { color: "#333" } : { color: "#000" },
            styles.time,
          ]}
        >
          {time}
        </Text>
        <TouchableOpacity
          onPress={confirmDelete}
          hitSlop={8}
          style={{ marginLeft: 12 }}
        >
          <Ionicons name="trash-outline" size={20} color="#cc0000" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(32,31,31,0.156)",
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
    color: "#000",
    fontWeight: "600",
  },
  time: {
    fontSize: 12,
    fontWeight: "600",
  },
  inActiveTitle: {
    fontSize: 18,
    color: "#333",
    fontWeight: "400",
    textDecorationLine: "line-through",
  },
  todoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  right: { flexDirection: "row", alignItems: "center" },
});
