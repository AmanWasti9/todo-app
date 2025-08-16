import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import TodoScreen from './screens/TodoScreen';
import AddTodoScreen from './screens/AddTodoScreen';
import { theme } from './utils/theme';
import { TodoProvider } from './utils/todoContext';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <TodoProvider>
          <NavigationContainer>
            <Stack.Navigator
              initialRouteName="TodoList"
              screenOptions={{
                headerShown: false,
                cardStyle: { backgroundColor: theme.colors.background },
              }}
            >
              <Stack.Screen name="TodoList" component={TodoScreen} />
              <Stack.Screen name="AddTodo" component={AddTodoScreen} />
            </Stack.Navigator>
          </NavigationContainer>
          <StatusBar style="auto" />
        </TodoProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
