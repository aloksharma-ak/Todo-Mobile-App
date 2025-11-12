import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Modal from "react-native-modal";

export default function AddTodo({
  isActive,
  onClose,
  value,
  onChangeText,
  onPressSubmit,
}: {
  isActive: boolean;
  onClose: () => void;
  value: string;
  onChangeText: (item: string) => void;
  onPressSubmit: () => void;
}) {
  return (
    <Modal
      isVisible={isActive}
      style={styles.modal}
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Add a new Todo</Text>
        <TextInput
          style={styles.inputContainer}
          placeholder="Enter Your Todo"
          value={value}
          onChangeText={onChangeText}
        />
        <TouchableOpacity style={styles.button} onPress={onPressSubmit}>
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    justifyContent: "flex-end",
  },
  container: {
    backgroundColor: "white",
    padding: 20,
    borderTopEndRadius: 20,
    borderTopStartRadius: 20,
  },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10, color: "black" },
  inputContainer: {
    borderWidth: 1,
    borderColor: "#000",
    padding: 15,
    borderRadius: 8,
  },
  button: {
    backgroundColor: "#007aff",
    padding: 15,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: 600,
    color: "white",
    textTransform: "uppercase",
  },
});
