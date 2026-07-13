import { useSignUp } from '@clerk/clerk-expo';
import { useState } from 'react';

export function useVerifyEmail() {
  const { signUp, setActive, isLoaded } = useSignUp();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = async (code: string) => {
    if (!isLoaded) return;
    if (code.length !== 6) {
      setError('Please enter the 6-digit code.');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      const result = await signUp.attemptEmailAddressVerification({ code });
      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId });
      }
    } catch (err: any) {
      setError(err?.errors?.[0]?.longMessage ?? 'Invalid code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (!isLoaded) return;
    try {
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
    } catch (err: any) {
      setError(err?.errors?.[0]?.longMessage ?? 'Failed to resend code.');
    }
  };

  return { handleVerify, handleResend, isLoading, error };
}
