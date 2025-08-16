import AsyncStorage from '@react-native-async-storage/async-storage';

const TODOS_KEY = '@todos';

export const storageUtils = {
  // Get all todos from storage
  async getTodos() {
    try {
      const todosJson = await AsyncStorage.getItem(TODOS_KEY);
      return todosJson ? JSON.parse(todosJson) : [];
    } catch (error) {
      console.error('Error getting todos from storage:', error);
      return [];
    }
  },

  // Save todos to storage
  async saveTodos(todos) {
    try {
      await AsyncStorage.setItem(TODOS_KEY, JSON.stringify(todos));
      return true;
    } catch (error) {
      console.error('Error saving todos to storage:', error);
      return false;
    }
  },

  // Clear all todos from storage
  async clearTodos() {
    try {
      await AsyncStorage.removeItem(TODOS_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing todos from storage:', error);
      return false;
    }
  },
};