import React from 'react';
import { ActivityIndicator, Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { useProfileContext } from '@/features/profile/context/ProfileContext';
import { useWorkouts } from '@/features/workouts/hooks/useWorkouts';
import { styles } from '@/styles/tabs/profile.style';
import { getInitials, formatTotalTime } from '@/shared/utils/formatters';

const MENU_ITEMS = [
  { id: '1', label: 'Screen Time',    icon: 'phone-portrait-outline', bg: '#EDE9FE', color: '#7C3AED', danger: false },
  { id: '2', label: 'Edit Profile',   icon: 'person-outline',         bg: '#EEF2FF', color: '#3B5BDB', danger: false },
  { id: '3', label: 'Notifications',  icon: 'notifications-outline',  bg: '#FEF3C7', color: '#D97706', danger: false },
  { id: '4', label: 'Settings',       icon: 'settings-outline',       bg: '#F3F4F6', color: '#6B7280', danger: false },
  { id: '5', label: 'Help & Support', icon: 'help-circle-outline',    bg: '#D1FAE5', color: '#059669', danger: false },
  { id: '6', label: 'Sign Out',       icon: 'log-out-outline',        bg: '#FEE2E2', color: '#EF4444', danger: true  },
];

export default function ProfileScreen() {
  const { signOut } = useAuth();
  const router = useRouter();
  const { profile, isLoading: profileLoading } = useProfileContext();
  const { stats, isLoading: workoutsLoading } = useWorkouts();

  const isLoading = profileLoading || workoutsLoading;

  const fullName = profile?.full_name || 'Athlete';
  const email    = profile?.email    || '';
  const initials = getInitials(fullName);

  const handleMenuPress = (label: string) => {
    if (label === 'Screen Time') {
      router.push('/(app)/(tabs)/profile/screen-time');
    } else if (label === 'Sign Out') {
      Alert.alert(
        'Sign Out',
        'Are you sure you want to sign out?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign Out', style: 'destructive', onPress: () => signOut() },
        ],
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Avatar + Name */}
        <View style={styles.topSection}>
          <View style={styles.avatarCircle}>
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.avatarText}>{initials}</Text>
            )}
          </View>
          <Text style={styles.userName}>{fullName}</Text>
          <Text style={styles.userEmail}>{email}</Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {isLoading ? '—' : stats.totalWorkouts}
            </Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {isLoading ? '—' : formatTotalTime(stats.totalDurationMinutes)}
            </Text>
            <Text style={styles.statLabel}>Total Time</Text>
          </View>
          <View style={[styles.statItem, { borderRightWidth: 0 }]}>
            <Text style={styles.statValue}>
              {isLoading ? '—' : stats.streak}
            </Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
        </View>

        {/* Menu */}
        <View style={styles.menuSection}>
          {MENU_ITEMS.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItem,
                index === MENU_ITEMS.length - 1 && { borderBottomWidth: 0 },
              ]}
              activeOpacity={0.8}
              onPress={() => handleMenuPress(item.label)}
            >
              <View style={[styles.menuIconBox, { backgroundColor: item.bg }]}>
                <Ionicons name={item.icon as any} size={20} color={item.color} />
              </View>
              <Text style={[styles.menuLabel, item.danger && styles.menuLabelDanger]}>
                {item.label}
              </Text>
              {!item.danger && (
                <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
              )}
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
