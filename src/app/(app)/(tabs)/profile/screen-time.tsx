import React from 'react';
import {
  ActivityIndicator, ScrollView, Text,
  TouchableOpacity, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useScreenTime } from '@/features/screenTime/hooks/useScreenTime';
import { formatMs } from '@/shared/utils/formatters';
import { styles } from '@/styles/tabs/screen-time.style';

export default function ScreenTimeScreen() {
  const router = useRouter();
  const { stats, isLoading, error, hasPermission, requestPermission } = useScreenTime();

  const totalMs = stats.reduce((sum, app) => sum + app.totalTimeMs, 0);
  const topMs = stats[0]?.totalTimeMs ?? 1;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Screen Time</Text>
      </View>

      {isLoading && (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#3B5BDB" />
        </View>
      )}

      {!isLoading && hasPermission === false && (
        <View style={styles.permissionCard}>
          <View style={styles.permissionIconCircle}>
            <Ionicons name="phone-portrait-outline" size={36} color="#3B5BDB" />
          </View>
          <Text style={styles.permissionTitle}>Permission Required</Text>
          <Text style={styles.permissionSubtitle}>
            To show your daily screen time, we need access to
            Usage Stats. Tap below and enable it in Settings.
          </Text>
          <TouchableOpacity
            style={styles.permissionButton}
            onPress={requestPermission}
            activeOpacity={0.8}
          >
            <Text style={styles.permissionButtonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      )}

      {!isLoading && hasPermission === true && (
        <ScrollView showsVerticalScrollIndicator={false}>

          <View style={styles.totalCard}>
            <View>
              <Text style={styles.totalLabel}>Total Screen Time Today</Text>
              <Text style={styles.totalValue}>{formatMs(totalMs)}</Text>
            </View>
            <View style={styles.totalIcon}>
              <Ionicons name="time-outline" size={28} color="#fff" />
            </View>
          </View>

          {error ? (
            <Text style={{ color: '#EF4444', margin: 20, textAlign: 'center' }}>
              {error}
            </Text>
          ) : (
            <>
              <Text style={styles.sectionTitle}>Top Apps</Text>
              {stats.map((app) => {
                const fillPercent = (app.totalTimeMs / topMs) * 100;
                return (
                  <View key={app.packageName} style={styles.appCard}>
                    <View style={styles.appRow}>
                      <Text style={styles.appName} numberOfLines={1}>
                        {app.appName}
                      </Text>
                      <Text style={styles.appTime}>{formatMs(app.totalTimeMs)}</Text>
                    </View>
                    <View style={styles.progressTrack}>
                      <View
                        style={[
                          styles.progressFill,
                          { width: `${fillPercent}%` },
                        ]}
                      />
                    </View>
                  </View>
                );
              })}
            </>
          )}

        </ScrollView>
      )}

    </SafeAreaView>
  );
}
