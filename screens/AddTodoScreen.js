import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  Appbar,
  Text,
  TextInput,
  Button,
  Chip,
  Divider,
  useTheme,
  Snackbar,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTodos, CATEGORIES, PRIORITIES } from '../utils/todoContext';

const AddTodoScreen = ({ navigation, route }) => {
  const theme = useTheme();
  const { addTodo, updateTodo } = useTodos();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('personal');
  const [priority, setPriority] = useState('medium');
  const [errors, setErrors] = useState({});
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const todo = route?.params?.todo;
  const isEditing = !!todo;

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setDescription(todo.description || '');
      setCategory(todo.category);
      setPriority(todo.priority);
    }
  }, [todo]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }
    
    if (description && description.length > 500) {
      newErrors.description = 'Description must be less than 500 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      const todoData = {
        title: title.trim(),
        description: description.trim(),
        category,
        priority,
      };

      if (isEditing) {
        await updateTodo(todo.id, todoData);
        setSnackbarMessage('Task updated successfully!');
      } else {
        await addTodo(todoData);
        setSnackbarMessage('Task added successfully!');
      }
      
      setSnackbarVisible(true);
      
      // Navigate back after a short delay
      setTimeout(() => {
        navigation.goBack();
      }, 1000);
    } catch (error) {
      setSnackbarMessage('Error saving task. Please try again.');
      setSnackbarVisible(true);
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  const renderCategoryChips = () => (
    <View style={styles.chipContainer}>
      {CATEGORIES.map((cat) => (
        <Chip
          key={cat.value}
          selected={category === cat.value}
          onPress={() => setCategory(cat.value)}
          style={[
            styles.chip,
            category === cat.value && {
              backgroundColor: theme.colors.primary,
            },
          ]}
          textStyle={[
            category === cat.value && { color: theme.colors.onPrimary },
          ]}
        >
          {cat.label}
        </Chip>
      ))}
    </View>
  );

  const renderPriorityChips = () => (
    <View style={styles.chipContainer}>
      {PRIORITIES.map((prio) => {
        const priorityColor = theme.colors[`priority${prio.value.charAt(0).toUpperCase() + prio.value.slice(1)}`] || theme.colors.primary;
        return (
          <Chip
            key={prio.value}
            selected={priority === prio.value}
            onPress={() => setPriority(prio.value)}
            style={[
              styles.chip,
              priority === prio.value && {
                backgroundColor: priorityColor,
              },
            ]}
            textStyle={[
              priority === prio.value && { color: theme.colors.onPrimary },
            ]}
          >
            {prio.label}
          </Chip>
        );
      })}
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.BackAction onPress={handleCancel} />
        <Appbar.Content title={isEditing ? 'Edit Task' : 'Add New Task'} />
        <Appbar.Action icon="check" onPress={handleSave} />
      </Appbar.Header>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.surface}>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Task Details
            </Text>
            
            <TextInput
              label="Title *"
              value={title}
              onChangeText={setTitle}
              mode="outlined"
              style={styles.input}
              error={!!errors.title}
              placeholder="Enter task title"
            />
            {errors.title && (
              <Text style={[styles.errorText, { color: theme.colors.error }]}>
                {errors.title}
              </Text>
            )}

            <TextInput
              label="Description"
              value={description}
              onChangeText={setDescription}
              mode="outlined"
              multiline
              numberOfLines={4}
              style={styles.input}
              error={!!errors.description}
              placeholder="Enter task description (optional)"
            />
            {errors.description && (
              <Text style={[styles.errorText, { color: theme.colors.error }]}>
                {errors.description}
              </Text>
            )}
          </View>

          <View style={styles.surface}>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Category
            </Text>
            {renderCategoryChips()}
          </View>

          <View style={styles.surface}>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Priority
            </Text>
            {renderPriorityChips()}
          </View>

          <View style={styles.buttonContainer}>
            <Button
              mode="outlined"
              onPress={handleCancel}
              style={[styles.button, styles.cancelButton]}
            >
              Cancel
            </Button>
            <Button
              mode="contained"
              onPress={handleSave}
              style={[styles.button, styles.saveButton]}
            >
              {isEditing ? 'Update Task' : 'Add Task'}
            </Button>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        style={styles.snackbar}
      >
        {snackbarMessage}
      </Snackbar>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  surface: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  sectionTitle: {
    marginBottom: 16,
    fontWeight: '600',
  },
  input: {
    marginBottom: 8,
  },
  errorText: {
    fontSize: 12,
    marginBottom: 8,
    marginLeft: 4,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginBottom: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  button: {
    flex: 1,
  },
  cancelButton: {
    borderWidth: 1,
  },
  saveButton: {
    elevation: 2,
  },
  snackbar: {
    marginBottom: 16,
  },
});

export default AddTodoScreen;