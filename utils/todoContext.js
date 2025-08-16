import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { storageUtils } from './storage';

// Todo data model
export const createTodo = ({
  title,
  description = '',
  category = 'personal',
  priority = 'medium',
  dueDate = null,
}) => ({
  id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
  title,
  description,
  category,
  priority,
  completed: false,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  dueDate,
});

// Categories and priorities
export const CATEGORIES = [
  { value: 'work', label: 'Work', color: '#3b82f6' },
  { value: 'personal', label: 'Personal', color: '#10b981' },
  { value: 'urgent', label: 'Urgent', color: '#ef4444' },
  { value: 'shopping', label: 'Shopping', color: '#f59e0b' },
  { value: 'health', label: 'Health', color: '#8b5cf6' },
];

export const PRIORITIES = [
  { value: 'low', label: 'Low', color: '#10b981' },
  { value: 'medium', label: 'Medium', color: '#f59e0b' },
  { value: 'high', label: 'High', color: '#ef4444' },
];

// Action types
const TODO_ACTIONS = {
  SET_TODOS: 'SET_TODOS',
  ADD_TODO: 'ADD_TODO',
  UPDATE_TODO: 'UPDATE_TODO',
  DELETE_TODO: 'DELETE_TODO',
  TOGGLE_TODO: 'TOGGLE_TODO',
  SET_LOADING: 'SET_LOADING',
};

// Reducer
const todoReducer = (state, action) => {
  switch (action.type) {
    case TODO_ACTIONS.SET_TODOS:
      return { ...state, todos: action.payload, loading: false };
    
    case TODO_ACTIONS.ADD_TODO:
      return { ...state, todos: [...state.todos, action.payload] };
    
    case TODO_ACTIONS.UPDATE_TODO:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id
            ? { ...action.payload, updatedAt: new Date().toISOString() }
            : todo
        ),
      };
    
    case TODO_ACTIONS.DELETE_TODO:
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload),
      };
    
    case TODO_ACTIONS.TOGGLE_TODO:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed, updatedAt: new Date().toISOString() }
            : todo
        ),
      };
    
    case TODO_ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };
    
    default:
      return state;
  }
};

// Initial state
const initialState = {
  todos: [],
  loading: true,
};

// Context
const TodoContext = createContext();

// Provider component
export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  // Load todos from storage on app start
  useEffect(() => {
    loadTodos();
  }, []);

  // Save todos to storage whenever todos change
  useEffect(() => {
    if (!state.loading) {
      storageUtils.saveTodos(state.todos);
    }
  }, [state.todos, state.loading]);

  const loadTodos = async () => {
    dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
    const todos = await storageUtils.getTodos();
    dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: todos });
  };

  const addTodo = (todoData) => {
    const newTodo = createTodo(todoData);
    dispatch({ type: TODO_ACTIONS.ADD_TODO, payload: newTodo });
    return newTodo;
  };

  const updateTodo = (updatedTodo) => {
    dispatch({ type: TODO_ACTIONS.UPDATE_TODO, payload: updatedTodo });
  };

  const deleteTodo = (todoId) => {
    dispatch({ type: TODO_ACTIONS.DELETE_TODO, payload: todoId });
  };

  const toggleTodo = (todoId) => {
    dispatch({ type: TODO_ACTIONS.TOGGLE_TODO, payload: todoId });
  };

  const value = {
    todos: state.todos,
    loading: state.loading,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    loadTodos,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

// Hook to use todo context
export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
};