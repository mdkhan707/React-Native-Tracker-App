import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AppTextInput from '@/shared/components/AppTextInput';
import PrimaryButton from '@/shared/components/PrimaryButton';
import GoogleButton from './components/GoogleButton';
import { useSignInForm } from '@/features/auth/hooks/useSignInForm';
import { useGoogleAuth } from '@/features/auth/hooks/useGoogleAuth';
import { styles } from '@/styles/auth/sign-in.style';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { handleSignIn, isLoading, error } = useSignInForm();
  const { handleGoogleSignIn, isLoading: isGoogleLoading } = useGoogleAuth();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Ionicons name="pulse-outline" size={32} color="#3B5BDB" />
          </View>
          <Text style={styles.appName}>FitTracker</Text>
          <Text style={styles.tagline}>
            Track your fitness journey{'\n'}and reach your goals
          </Text>
        </View>

        {/* Form */}
        <View style={styles.formContainer}>
          <Text style={styles.cardTitle}>Welcome Back</Text>

          <Text style={styles.label}>Email</Text>
          <View style={styles.inputSpacing}>
            <AppTextInput
              icon="mail-outline"
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputSpacing}>
            <AppTextInput
              icon="lock-closed-outline"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {!!error && <Text style={styles.errorText}>{error}</Text>}

          <PrimaryButton
            title="Sign In"
            icon="log-in-outline"
            onPress={() => handleSignIn(email, password)}
            isLoading={isLoading}
          />

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          <GoogleButton onPress={handleGoogleSignIn} isLoading={isGoogleLoading} />
        </View>

        <Text style={styles.bottomText}>
          Don't have an account?{' '}
          <Link href="/(auth)/sign-up">
            <Text style={styles.signUpLink}>Sign Up</Text>
          </Link>
        </Text>
        <Text style={styles.footer}>Start your fitness journey today</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
