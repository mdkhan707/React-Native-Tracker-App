import React, { createContext, useContext, useEffect, useState } from 'react';
import { useUser } from '@clerk/clerk-expo';
import { useSupabaseClient } from '@/lib/useSupabaseClient';
import type { Profile } from '@/lib/database.types';

interface ProfileContextValue {
  profile: Profile | null;
  isLoading: boolean;
  error: string;
  updatePreferredUnit: (unit: 'kg' | 'lbs') => Promise<void>;
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const { user } = useUser();
  const supabase = useSupabaseClient();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) syncProfile();
  }, [user?.id]);

  const syncProfile = async () => {
    if (!user) return;
    setIsLoading(true);
    setError('');
    try {
      const { data, error: fetchError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (fetchError && fetchError.code === 'PGRST116') {
        const { data: newProfile, error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: user.id,
            email: user.primaryEmailAddress?.emailAddress ?? '',
            full_name: user.fullName ?? '',
            avatar_url: user.imageUrl ?? null,
          })
          .select()
          .single();

        if (insertError) throw insertError;
        setProfile(newProfile);
      } else if (fetchError) {
        throw fetchError;
      } else {
        setProfile(data);
      }
    } catch (err: any) {
      setError(err.message ?? 'Failed to load profile.');
    } finally {
      setIsLoading(false);
    }
  };

  const updatePreferredUnit = async (unit: 'kg' | 'lbs') => {
    if (!user) return;
    const { data, error: updateError } = await supabase
      .from('profiles')
      .update({ preferred_unit: unit })
      .eq('id', user.id)
      .select()
      .single();
    if (!updateError && data) setProfile(data);
  };

  return (
    <ProfileContext.Provider value={{ profile, isLoading, error, updatePreferredUnit }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfileContext(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfileContext must be used inside ProfileProvider');
  return ctx;
}
