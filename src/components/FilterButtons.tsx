// components/FilterButtons.tsx
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { FilterType } from '../types';

interface FilterButtonsProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export const FilterButtons: React.FC<FilterButtonsProps> = ({ filter, onFilterChange }) => {
  return (
    <View style={styles.container}>
      {(['all', 'pending', 'completed'] as FilterType[]).map(f => (
        <TouchableOpacity
          key={f}
          style={[styles.button, filter === f && styles.buttonActive]}
          onPress={() => onFilterChange(f)}
        >
          <Text style={[styles.text, filter === f && styles.textActive]}>
            {f === 'all' ? 'Todas' : f === 'pending' ? 'Pendientes' : 'Completadas'}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  buttonActive: {
    backgroundColor: '#007AFF',
  },
  text: {
    fontSize: 14,
    color: '#333',
  },
  textActive: {
    color: '#fff',
  },
});