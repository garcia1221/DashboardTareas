// screens/DashboardScreen.tsx
import React, { useEffect, useCallback } from 'react';
import { View, FlatList, RefreshControl, Text, StyleSheet } from 'react-native';
import { useTaskStore } from '../store/taskStore';
import { useConnectivity } from '../hooks/useConnectivity';
import { TaskItem } from '../components/TaskItem';
import { FilterButtons } from '../components/FilterButtons';
import { Task } from '../types';

export const DashboardScreen: React.FC = () => {
  const {
    filteredTasks,
    filter,
    loading,
    error,
    loadTasks,
    toggleTask,
    setFilter,
    syncTasks,
  } = useTaskStore();
  const isConnected = useConnectivity();

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  useEffect(() => {
    if (isConnected) {
      syncTasks();
    }
  }, [isConnected, syncTasks]);

  const onRefresh = useCallback(() => {
    if (isConnected) {
      syncTasks();
    }
  }, [isConnected, syncTasks]);

  const renderItem = ({ item }: { item: Task }) => (
    <TaskItem task={item} onToggle={toggleTask} />
  );

  return (
    <View style={styles.container}>
      <FilterButtons filter={filter} onFilterChange={setFilter} />
      {error && <Text style={styles.error}>{error}</Text>}
      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <Text style={styles.empty}>No hay tareas disponibles</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    padding: 16,
  },
  empty: {
    textAlign: 'center',
    padding: 32,
    color: '#999',
  },
});