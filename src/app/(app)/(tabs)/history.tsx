import React from 'react';
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useWorkouts } from '@/features/workouts/hooks/useWorkouts';
import { styles } from '@/styles/tabs/history.style';
import { formatDuration, formatDate, formatTotalTime } from '@/shared/utils/formatters';

export default function HistoryScreen() {
  const { workouts, stats, isLoading, error, refresh } = useWorkouts();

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
          <TouchableOpacity onPress={refresh} style={{ marginTop: 16 }}>
            <Text style={{ color: '#3B5BDB', fontWeight: '600' }}>Try again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>History</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Ionicons name="trophy-outline" size={22} color="#F59E0B" />
            <Text style={styles.summaryValue}>{stats.totalWorkouts}</Text>
            <Text style={styles.summaryLabel}>Total{'\n'}Workouts</Text>
          </View>
          <View style={styles.summaryCard}>
            <Ionicons name="time-outline" size={22} color="#3B5BDB" />
            <Text style={styles.summaryValue}>{formatTotalTime(stats.totalDurationMinutes)}</Text>
            <Text style={styles.summaryLabel}>Total{'\n'}Time</Text>
          </View>
          <View style={styles.summaryCard}>
            <Ionicons name="flame-outline" size={22} color="#EF4444" />
            <Text style={styles.summaryValue}>{stats.streak}</Text>
            <Text style={styles.summaryLabel}>Day{'\n'}Streak</Text>
          </View>
        </View>

        {/* Workout List */}
        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>All Workouts</Text>

          {workouts.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 40 }}>
              <Ionicons name="barbell-outline" size={48} color="#D1D5DB" />
              <Text style={{ color: '#9CA3AF', marginTop: 12, fontSize: 16 }}>
                No workouts yet
              </Text>
              <Text style={{ color: '#D1D5DB', marginTop: 4, fontSize: 14 }}>
                Complete your first workout to see it here
              </Text>
            </View>
          ) : (
            workouts.map((item) => {
              const exerciseCount = item.workout_exercises?.[0]?.count ?? 0;
              return (
                <TouchableOpacity key={item.id} style={styles.historyCard} activeOpacity={0.8}>
                  <View style={styles.historyIconBox}>
                    <Ionicons name="barbell-outline" size={22} color="#3B5BDB" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.historyWorkoutName}>{item.name}</Text>
                    <Text style={styles.historyMeta}>
                      {exerciseCount > 0 ? `${exerciseCount} exercise${exerciseCount !== 1 ? 's' : ''}` : 'No exercises logged'}
                    </Text>
                  </View>
                  <View style={styles.historyRight}>
                    <Text style={styles.historyDuration}>
                      {formatDuration(item.duration_seconds)}
                    </Text>
                    <Text style={styles.historyDate}>{formatDate(item.started_at)}</Text>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
