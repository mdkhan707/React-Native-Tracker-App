import { useEffect, useRef, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import ScreenTime, { AppUsageStat } from '@/modules/ScreenTime';

const LOG = '[ScreenTime]';

export interface ScreenTimeState {
  stats: AppUsageStat[];
  isLoading: boolean;
  error: string;
  hasPermission: boolean | null;
  requestPermission: () => Promise<void>;
  refresh: () => Promise<void>;
}

export function useScreenTime(): ScreenTimeState {
  const [stats, setStats] = useState<AppUsageStat[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  const isMounted = useRef(true);

  const checkPermission = async (): Promise<boolean> => {
    if (!ScreenTime) {
      console.log(`${LOG} ScreenTime module is null — running on iOS or module not registered`);
      return false;
    }
    try {
      console.log(`${LOG} Checking usage stats permission...`);
      const granted = await ScreenTime.hasPermission();
      console.log(`${LOG} Permission result: ${granted}`);
      if (isMounted.current) setHasPermission(granted);
      return granted;
    } catch (err: any) {
      console.log(`${LOG} Permission check failed:`, err?.message);
      return false;
    }
  };

  const fetchStats = async () => {
    if (!ScreenTime) return;
    if (isMounted.current) {
      setIsLoading(true);
      setError('');
    }
    try {
      console.log(`${LOG} Fetching usage stats from native module...`);
      const data = await ScreenTime.getUsageStats();
      console.log(`${LOG} Received ${data.length} apps`);
      data.forEach((app, i) => {
        const mins = Math.round(app.totalTimeMs / 60000);
        console.log(`${LOG}   [${i + 1}] ${app.appName} (${app.packageName}) — ${mins}m`);
      });
      if (isMounted.current) setStats(data);
    } catch (err: any) {
      console.log(`${LOG} getUsageStats error:`, err?.message);
      if (isMounted.current) setError(err.message ?? 'Failed to load screen time.');
    } finally {
      if (isMounted.current) setIsLoading(false);
    }
  };

  const refresh = async () => {
    console.log(`${LOG} refresh() called`);
    const granted = await checkPermission();
    if (granted) {
      await fetchStats();
    } else {
      console.log(`${LOG} Permission not granted — skipping fetchStats`);
    }
  };

  const requestPermission = async () => {
    if (!ScreenTime) return;
    console.log(`${LOG} Opening permission settings...`);
    await ScreenTime.openPermissionSettings();
  };

  useEffect(() => {
    isMounted.current = true;
    console.log(`${LOG} Screen mounted — running initial refresh`);

    refresh();

    const subscription = AppState.addEventListener(
      'change',
      (nextState: AppStateStatus) => {
        console.log(`${LOG} AppState changed to: ${nextState}`);
        if (nextState === 'active') {
          console.log(`${LOG} App became active — re-checking permission and stats`);
          refresh();
        }
      }
    );

    return () => {
      console.log(`${LOG} Screen unmounted — cleaning up`);
      isMounted.current = false;
      subscription.remove();
    };
  }, []);

  return { stats, isLoading, error, hasPermission, requestPermission, refresh };
}
