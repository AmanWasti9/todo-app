import React from 'react';
import {
  View,
  StyleSheet,
  Pressable,
} from 'react-native';
import {
  Card,
  Text,
  Checkbox,
  Chip,
  IconButton,
  useTheme,
} from 'react-native-paper';
import { useTodos, CATEGORIES, PRIORITIES } from '../utils/todoContext';
import { colors } from '../utils/theme';

const TodoItem = ({ todo, onEdit }) => {
  const theme = useTheme();
  const { toggleTodo, deleteTodo } = useTodos();

  const category = CATEGORIES.find(cat => cat.value === todo.category);
  const priority = PRIORITIES.find(pri => pri.value === todo.priority);

  const handleToggle = () => {
    toggleTodo(todo.id);
  };

  const handleDelete = () => {
    deleteTodo(todo.id);
  };

  const handleEdit = () => {
    onEdit(todo);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Card
      style={[
        styles.card,
        {
          backgroundColor: todo.completed
            ? theme.colors.surfaceVariant
            : theme.colors.surface,
          opacity: todo.completed ? 0.7 : 1,
        },
      ]}
      elevation={todo.completed ? 1 : 2}
    >
      <Pressable onPress={handleEdit} style={styles.pressable}>
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Checkbox
                status={todo.completed ? 'checked' : 'unchecked'}
                onPress={handleToggle}
                color={theme.colors.primary}
              />
              <View style={styles.titleContainer}>
                <Text
                  variant="titleMedium"
                  style={[
                    styles.title,
                    {
                      color: todo.completed
                        ? theme.colors.onSurfaceVariant
                        : theme.colors.onSurface,
                      textDecorationLine: todo.completed ? 'line-through' : 'none',
                    },
                  ]}
                  numberOfLines={2}
                >
                  {todo.title}
                </Text>
                {todo.description ? (
                  <Text
                    variant="bodyMedium"
                    style={[
                      styles.description,
                      {
                        color: todo.completed
                          ? theme.colors.onSurfaceVariant
                          : theme.colors.onSurfaceVariant,
                      },
                    ]}
                    numberOfLines={3}
                  >
                    {todo.description}
                  </Text>
                ) : null}
              </View>
            </View>
            
            <View style={styles.actions}>
              <IconButton
                icon="pencil"
                size={20}
                onPress={handleEdit}
                iconColor={theme.colors.onSurfaceVariant}
              />
              <IconButton
                icon="delete"
                size={20}
                onPress={handleDelete}
                iconColor={theme.colors.error}
              />
            </View>
          </View>

          <View style={styles.footer}>
            <View style={styles.tags}>
              {category && (
                <Chip
                  style={[
                    styles.chip,
                    { backgroundColor: category.color + '20' },
                  ]}
                  textStyle={[
                    styles.chipText,
                    { color: category.color },
                  ]}
                  compact
                >
                  {category.label}
                </Chip>
              )}
              {priority && (
                <Chip
                  style={[
                    styles.chip,
                    { backgroundColor: priority.color + '20' },
                  ]}
                  textStyle={[
                    styles.chipText,
                    { color: priority.color },
                  ]}
                  compact
                >
                  {priority.label}
                </Chip>
              )}
            </View>
            
            <Text
              variant="labelSmall"
              style={[
                styles.date,
                { color: theme.colors.onSurfaceVariant },
              ]}
            >
              {formatDate(todo.createdAt)}
            </Text>
          </View>
        </View>
      </Pressable>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    borderRadius: 12,
  },
  pressable: {
    borderRadius: 12,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    marginRight: 8,
  },
  titleContainer: {
    flex: 1,
    marginLeft: 8,
  },
  title: {
    fontWeight: '600',
    lineHeight: 22,
  },
  description: {
    marginTop: 4,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tags: {
    flexDirection: 'row',
    flex: 1,
    gap: 6,
  },
  chip: {
    height: 30,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  date: {
    fontSize: 11,
    opacity: 0.7,
  },
});

export default TodoItem;