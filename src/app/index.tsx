import React, { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import ActionButton from "../components/ActionButton";
import AddTodo from "../components/AddTodo";
import Header from "../components/Header";
import TodoCard from "../components/TodoCard";
import { loadTodos, saveTodos } from "../lib/storage";

export interface TodoData {
  id: string;
  title: string;
  isCompleted: boolean;
  time: string;
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<TodoData[]>([]);
  const [todo, setTodo] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const stored = await loadTodos();
        setData(stored);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (ready) saveTodos(data);
  }, [data, ready]);

  const onSubmitTodo = () => {
    if (!todo.trim()) {
      Alert.alert("Warning!!", "Please enter your todo");
      return;
    }
    const newItem: TodoData = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, // simple id
      title: todo.trim(),
      isCompleted: false,
      time: new Date().toDateString(),
    };

    setData((prev) => [newItem, ...prev]);
    setTodo("");
    setOpen(false);
  };

  const toggleTodo = (id: string) => {
    setData((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t))
    );
  };

  const removeTodo = (id: string) => {
    setData((prev) => prev.filter((t) => t.id !== id));
  };

  if (!ready) {
    return null;
  }

  const handleClearAll = () => {
    if (data.length === 0) return;
    Alert.alert("Clear all todos?", "This cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear All",
        style: "destructive",
        onPress: async () => {
          setData([]);
          await saveTodos([]);
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Header onClearAll={handleClearAll} disabled={data.length === 0} />
      <View style={styles.todoContainer}>
        <FlatList
          data={data}
          contentContainerStyle={{ gap: 10 }}
          ListEmptyComponent={
            <Text style={styles.noDataFound}>No Data Found</Text>
          }
          renderItem={({ item }) => (
            <TodoCard
              id={item.id}
              title={item.title}
              time={item.time}
              isCompleted={item.isCompleted}
              onToggle={toggleTodo}
              onDelete={removeTodo}
            />
          )}
        />
      </View>
      <AddTodo
        isActive={open}
        onClose={() => setOpen(false)}
        value={todo}
        onChangeText={(e) => setTodo(e)}
        onPressSubmit={onSubmitTodo}
      />
      <ActionButton onPress={() => setOpen(true)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flex: 1,
  },
  todoContainer: {
    flex: 1,
    padding: 20,
    gap: 10,
  },
  noDataFound: {
    fontSize: 16,
    textAlign: "center",
    color: "#333",
    marginTop: 120,
  },
});
