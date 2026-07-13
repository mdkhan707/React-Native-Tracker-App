import { useSSO } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { useCallback, useEffect, useState } from 'react';

export function useGoogleAuth() {
  const router = useRouter();
  const { startSSOFlow } = useSSO();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    void WebBrowser.warmUpAsync();
    return () => { void WebBrowser.coolDownAsync(); };
  }, []);

  const handleGoogleSignIn = useCallback(async () => {
    setIsLoading(true);
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: 'oauth_google',
        redirectUrl: Linking.createURL('/'),
      });
      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
        router.replace('/(app)/(tabs)');
      }
    } catch (err: any) {
      console.error('Google sign-in error:', err?.errors?.[0]?.longMessage ?? err);
    } finally {
      setIsLoading(false);
    }
  }, [startSSOFlow, router]);

  return { handleGoogleSignIn, isLoading };
}
