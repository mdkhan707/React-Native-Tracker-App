import { useAuth } from '@clerk/clerk-expo';
import { useRouter, Slot } from 'expo-router';
import { useEffect } from 'react';

export default function AuthLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.replace('/(app)/(tabs)');
    }
  }, [isLoaded, isSignedIn]);

  if (!isLoaded) return null;

  return <Slot />;
}
