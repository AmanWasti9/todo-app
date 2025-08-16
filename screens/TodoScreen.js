import React, { useState, useEffect } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import {
  Appbar,
  Searchbar,
  FAB,
  Text,
  Chip,
  ActivityIndicator,
  useTheme,
  IconButton,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTodos, CATEGORIES, PRIORITIES } from '../utils/todoContext';
import TodoItem from '../components/TodoItem';

const TodoScreen = ({ navigation }) => {
  const theme = useTheme();
  const { todos, loading, loadTodos } = useTodos();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [showCompleted, setShowCompleted] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [categoryAccordionOpen, setCategoryAccordionOpen] = useState(false);
  const [priorityAccordionOpen, setPriorityAccordionOpen] = useState(false);

  // Filter todos based on search, category, priority, and completion status
  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         todo.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || todo.category === selectedCategory;
    const matchesPriority = !selectedPriority || todo.priority === selectedPriority;
    const matchesCompletion = showCompleted || !todo.completed;
    
    return matchesSearch && matchesCategory && matchesPriority && matchesCompletion;
  });

  // Sort todos: incomplete first, then by priority (high to low), then by creation date
  const sortedTodos = filteredTodos.sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed - b.completed;
    }
    
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }
    
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTodos();
    setRefreshing(false);
  };

  const handleAddTodo = () => {
    navigation.navigate('AddTodo');
  };

  const handleEditTodo = (todo) => {
    navigation.navigate('AddTodo', { todo });
  };

  const renderTodoItem = ({ item }) => (
    <TodoItem
      todo={item}
      onEdit={handleEditTodo}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text
        variant="headlineSmall"
        style={[styles.emptyTitle, { color: theme.colors.onSurfaceVariant }]}
      >
        {searchQuery || selectedCategory || selectedPriority
          ? "No tasks match your filters"
          : "No tasks yet"}
      </Text>
      <Text
        variant="bodyLarge"
        style={[styles.emptySubtitle, { color: theme.colors.onSurfaceVariant }]}
      >
        {searchQuery || selectedCategory || selectedPriority
          ? "Try adjusting your search or filters"
          : "Tap the + button to add your first todo"}
      </Text>
    </View>
  );

  const renderCategoryChips = () => (
    <View style={styles.chipContainer}>
      <Chip
        selected={!selectedCategory}
        onPress={() => setSelectedCategory(null)}
        style={styles.chip}
        textStyle={styles.chipText}
      >
        All
      </Chip>
      {CATEGORIES.map(category => (
        <Chip
          key={category.value}
          selected={selectedCategory === category.value}
          onPress={() => setSelectedCategory(
            selectedCategory === category.value ? null : category.value
          )}
          style={[styles.chip, { backgroundColor: selectedCategory === category.value ? category.color : undefined }]}
          textStyle={styles.chipText}
        >
          {category.label}
        </Chip>
      ))}
    </View>
  );

  const renderPriorityChips = () => (
    <View style={styles.chipContainer}>
      <Chip
        selected={!selectedPriority}
        onPress={() => setSelectedPriority(null)}
        style={styles.chip}
        textStyle={styles.chipText}
      >
        All Priorities
      </Chip>
      {PRIORITIES.map(priority => (
        <Chip
          key={priority.value}
          selected={selectedPriority === priority.value}
          onPress={() => setSelectedPriority(
            selectedPriority === priority.value ? null : priority.value
          )}
          style={[styles.chip, { backgroundColor: selectedPriority === priority.value ? priority.color : undefined }]}
          textStyle={styles.chipText}
        >
          {priority.label}
        </Chip>
      ))}
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Appbar.Header>
          <Appbar.Content title="My Tasks" />
        </Appbar.Header>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
          <Text variant="bodyLarge" style={styles.loadingText}>
            Loading your tasks...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.Content title="My Tasks" />
        <Appbar.Action
          icon={showCompleted ? 'eye' : 'eye-off'}
          onPress={() => setShowCompleted(!showCompleted)}
        />
      </Appbar.Header>

      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search tasks..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
      </View>

      <View style={styles.filtersContainer}>
        <TouchableOpacity 
          style={styles.accordionHeader}
          onPress={() => setCategoryAccordionOpen(!categoryAccordionOpen)}
        >
          <Text variant="labelLarge" style={styles.filterLabel}>
            Categories
          </Text>
          <IconButton 
            icon={categoryAccordionOpen ? "chevron-up" : "chevron-down"}
            size={20}
            style={styles.accordionIcon}
          />
        </TouchableOpacity>
        {categoryAccordionOpen && renderCategoryChips()}
        
        <TouchableOpacity 
          style={styles.accordionHeader}
          onPress={() => setPriorityAccordionOpen(!priorityAccordionOpen)}
        >
          <Text variant="labelLarge" style={[styles.filterLabel, styles.priorityLabel]}>
            Priority
          </Text>
          <IconButton 
            icon={priorityAccordionOpen ? "chevron-up" : "chevron-down"}
            size={20}
            style={styles.accordionIcon}
          />
        </TouchableOpacity>
        {priorityAccordionOpen && renderPriorityChips()}
      </View>

      <FlatList
        data={sortedTodos}
        renderItem={renderTodoItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      />

      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={handleAddTodo}
      />

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
  },
  searchContainer: {
    margin: 16,
    marginBottom: 8,
    borderRadius: 12,
    backgroundColor: 'transparent',
    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 1,
    // },
    // shadowOpacity: 0.22,
    // shadowRadius: 2.22,
    // elevation: 3,
  },
  searchbar: {
    elevation: 0,
  },
  filtersContainer: {
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 16,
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
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  accordionIcon: {
    margin: 0,
  },
  filterLabel: {
    fontWeight: '600',
  },
  priorityLabel: {
    marginTop: 16,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginRight: 8,
    marginBottom: 4,
  },
  chipText: {
    fontSize: 12,
  },
  listContainer: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 100,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '600',
  },
  emptySubtitle: {
    textAlign: 'center',
    opacity: 0.7,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    borderRadius: 28,
  },
});

export default TodoScreen;