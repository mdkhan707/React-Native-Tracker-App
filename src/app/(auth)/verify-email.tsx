import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '@/shared/components/PrimaryButton';
import { useVerifyEmail } from '@/features/auth/hooks/useVerifyEmail';
import { styles } from '@/styles/auth/verify-email.style';

export default function VerifyEmailScreen() {
  const [code, setCode] = useState('');
  const [focused, setFocused] = useState(false);
  const { handleVerify, handleResend, isLoading, error } = useVerifyEmail();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.iconCircle}>
          <Ionicons name="mail-open-outline" size={40} color="#3B5BDB" />
        </View>

        <Text style={styles.title}>Check Your Email</Text>
        <Text style={styles.subtitle}>
          We sent a 6-digit code to your email address.{'\n'}Enter it below to verify your account.
        </Text>

        <TextInput
          style={[styles.codeInput, focused && styles.codeInputFocused]}
          value={code}
          onChangeText={(text) => setCode(text.replace(/\D/g, '').slice(0, 6))}
          placeholder="000000"
          placeholderTextColor="#D1D5DB"
          keyboardType="number-pad"
          maxLength={6}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />

        {!!error && <Text style={styles.error}>{error}</Text>}

        <PrimaryButton
          title="Verify Email"
          icon="checkmark-circle-outline"
          onPress={() => handleVerify(code)}
          isLoading={isLoading}
        />

        <TouchableOpacity style={styles.resendRow} onPress={handleResend}>
          <Text style={styles.resendText}>Didn't receive the code? </Text>
          <Text style={styles.resendLink}>Resend</Text>
        </TouchableOpacity>

        <Link href="/(auth)/sign-up" style={styles.backRow}>
          <Text style={styles.backText}>Wrong email? </Text>
          <Text style={styles.backLink}>Go back</Text>
        </Link>
      </ScrollView>
    </SafeAreaView>
  );
}
