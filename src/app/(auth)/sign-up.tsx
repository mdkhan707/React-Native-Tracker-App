import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AppTextInput from '@/shared/components/AppTextInput';
import PrimaryButton from '@/shared/components/PrimaryButton';
import GoogleButton from './components/GoogleButton';
import { useSignUpForm } from '@/features/auth/hooks/useSignUpForm';
import { useGoogleAuth } from '@/features/auth/hooks/useGoogleAuth';
import { styles } from '@/styles/auth/sign-up.style';

export default function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const { handleSignUp, isLoading, error } = useSignUpForm();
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
          <Text style={styles.formTitle}>Create Account</Text>

          <Text style={styles.label}>Full Name</Text>
          <View style={styles.inputSpacing}>
            <AppTextInput
              icon="person-outline"
              placeholder="Enter your full name"
              value={name}
              onChangeText={setName}
            />
          </View>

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

          <Text style={styles.label}>Confirm Password</Text>
          <View style={styles.inputSpacing}>
            <AppTextInput
              icon="lock-closed-outline"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />
          </View>

          {!!error && <Text style={styles.errorText}>{error}</Text>}

          <PrimaryButton
            title="Sign Up"
            icon="person-add-outline"
            onPress={() => handleSignUp(name, email, password, confirmPassword)}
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
          Already have an account?{' '}
          <Link href="/(auth)/sign-in">
            <Text style={styles.signInLink}>Sign In</Text>
          </Link>
        </Text>
        <Text style={styles.footer}>Start your fitness journey today</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
