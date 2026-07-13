import { useUser } from '@clerk/clerk-expo';
import { useEffect, useState } from 'react';
import { useSupabaseClient } from '@/lib/useSupabaseClient';
import type { Profile } from '@/lib/database.types';

export function useProfile() {
  const { user } = useUser();
  const supabase = useSupabaseClient();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) syncProfile();
  }, [user?.id]);

  // Creates profile row on first login, fetches it on subsequent logins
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
        // Row not found — first login, create the profile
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

  return { profile, isLoading, error, updatePreferredUnit };
}
