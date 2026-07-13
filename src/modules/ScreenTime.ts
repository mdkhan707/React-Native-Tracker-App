import { NativeModules, Platform } from 'react-native';

export interface AppUsageStat {
  packageName: string;
  appName: string;
  totalTimeMs: number;
}

interface ScreenTimeInterface {
  hasPermission(): Promise<boolean>;
  openPermissionSettings(): Promise<boolean>;
  getUsageStats(): Promise<AppUsageStat[]>;
}

const { ScreenTime } = NativeModules;

export default Platform.OS === 'android'
  ? (ScreenTime as ScreenTimeInterface)
  : null;
