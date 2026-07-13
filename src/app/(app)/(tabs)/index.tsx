import React from 'react';
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useProfileContext } from '@/features/profile/context/ProfileContext';
import { useWorkouts } from '@/features/workouts/hooks/useWorkouts';
import { styles } from '@/styles/tabs/home.style';
import { getGreeting, getInitials, formatDuration, formatDate } from '@/shared/utils/formatters';

export default function HomeScreen() {
  const router = useRouter();
  const { profile, isLoading: profileLoading } = useProfileContext();
  const { workouts, stats, isLoading: workoutsLoading } = useWorkouts();

  const recentWorkouts = workouts.slice(0, 3);
  const isLoading = profileLoading || workoutsLoading;

  const fullName = profile?.full_name || 'Athlete';
  const initials = getInitials(fullName);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.userName}>{fullName}</Text>
          </View>
          <View style={styles.avatarCircle}>
            {isLoading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.avatarText}>{initials}</Text>
            )}
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons name="barbell-outline" size={22} color="#3B5BDB" />
            <Text style={styles.statValue}>
              {isLoading ? '—' : stats.totalWorkouts}
            </Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="flame-outline" size={22} color="#EF4444" />
            <Text style={styles.statValue}>
              {isLoading ? '—' : stats.streak}
            </Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="time-outline" size={22} color="#F59E0B" />
            <Text style={styles.statValue}>
              {isLoading ? '—' : stats.totalDurationMinutes}
            </Text>
            <Text style={styles.statLabel}>Minutes</Text>
          </View>
        </View>

        {/* Start Workout Banner */}
        <View style={styles.startBanner}>
          <View>
            <Text style={styles.startBannerTitle}>Ready to train?</Text>
            <Text style={styles.startBannerSub}>Start your workout now</Text>
          </View>
          <TouchableOpacity
            style={styles.startButton}
            activeOpacity={0.8}
            onPress={() => router.push('/(app)/(tabs)/Workout')}
          >
            <Text style={styles.startButtonText}>Start</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Workouts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Workouts</Text>
            <TouchableOpacity onPress={() => router.push('/(app)/(tabs)/history')}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          {isLoading ? (
            <ActivityIndicator color="#3B5BDB" style={{ marginTop: 16 }} />
          ) : recentWorkouts.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 32 }}>
              <Ionicons name="barbell-outline" size={40} color="#D1D5DB" />
              <Text style={{ color: '#9CA3AF', marginTop: 8 }}>No workouts yet</Text>
            </View>
          ) : (
            recentWorkouts.map((item) => (
              <TouchableOpacity key={item.id} style={styles.workoutCard} activeOpacity={0.8}>
                <View style={styles.workoutIconBox}>
                  <Ionicons name="barbell-outline" size={22} color="#3B5BDB" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.workoutName}>{item.name}</Text>
                  <Text style={styles.workoutMeta}>{formatDate(item.started_at)}</Text>
                </View>
                <Text style={styles.workoutDuration}>
                  {formatDuration(item.duration_seconds)}
                </Text>
              </TouchableOpacity>
            ))
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
