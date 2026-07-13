import { useSignIn } from '@clerk/clerk-expo';
import { useState } from 'react';

export function useSignInForm() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignIn = async (email: string, password: string) => {
    if (!isLoaded) return;
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      const result = await signIn.create({ identifier: email.trim(), password });
      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId });
      }
    } catch (err: any) {
      setError(err?.errors?.[0]?.longMessage ?? 'Sign in failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return { handleSignIn, isLoading, error };
}
