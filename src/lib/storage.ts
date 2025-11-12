// lib/storage.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { TodoData } from "../app";
const TODOS_KEY = "my_todos_v1";

export async function loadTodos(): Promise<TodoData[]> {
  try {
    const raw = await AsyncStorage.getItem(TODOS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export async function saveTodos(todos: TodoData[]) {
  try {
    await AsyncStorage.setItem(TODOS_KEY, JSON.stringify(todos));
  } catch {
    // no-op
  }
}
