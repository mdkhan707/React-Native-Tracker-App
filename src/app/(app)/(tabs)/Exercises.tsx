import React, { useState } from 'react';
import { ActivityIndicator, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useExercises } from '@/features/exercises/hooks/useExercises';
import { styles } from '@/styles/tabs/Exercises.style';

const MUSCLE_ICONS: Record<string, string> = {
  Chest: 'barbell-outline',
  Back: 'fitness-outline',
  Legs: 'body-outline',
  Shoulders: 'barbell-outline',
  Arms: 'fitness-outline',
  Core: 'body-outline',
  Cardio: 'bicycle-outline',
};

export default function ExercisesScreen() {
  const [activeGroup, setActiveGroup] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { muscleGroups, filterByMuscleGroup, search, isLoading, error } = useExercises();

  const displayed = searchQuery.trim()
    ? search(searchQuery)
    : filterByMuscleGroup(activeGroup);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#3B5BDB" />
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
          <Text style={{ color: '#EF4444', textAlign: 'center' }}>{error}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Exercises</Text>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search exercises..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Muscle Group Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryScroll}
      >
        {muscleGroups.map((group) => (
          <TouchableOpacity
            key={group}
            style={[styles.categoryChip, activeGroup === group && styles.categoryChipActive]}
            onPress={() => { setActiveGroup(group); setSearchQuery(''); }}
            activeOpacity={0.8}
          >
            <Text style={[styles.categoryText, activeGroup === group && styles.categoryTextActive]}>
              {group}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Exercise List */}
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {displayed.length === 0 ? (
          <Text style={{ textAlign: 'center', color: '#9CA3AF', marginTop: 32 }}>
            No exercises found.
          </Text>
        ) : (
          displayed.map((ex) => (
            <TouchableOpacity key={ex.id} style={styles.exerciseCard} activeOpacity={0.8}>
              <View style={styles.exerciseIconBox}>
                <Ionicons
                  name={(MUSCLE_ICONS[ex.muscle_group] ?? 'barbell-outline') as any}
                  size={22}
                  color="#3B5BDB"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.exerciseName}>{ex.name}</Text>
                <Text style={styles.exerciseMuscle}>{ex.muscle_group}</Text>
              </View>
              <View style={styles.exerciseBadge}>
                <Text style={styles.exerciseBadgeText}>{ex.category}</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
