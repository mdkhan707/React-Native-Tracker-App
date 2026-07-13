import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { height, ResponsiveScaling, width } from '@/shared/utils/responsive';

interface GoogleButtonProps {
  onPress: () => void;
  isLoading?: boolean;
}

export default function GoogleButton({ onPress, isLoading = false }: GoogleButtonProps) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={isLoading}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color="#DB4437" />
      ) : (
        <AntDesign name="google" size={ResponsiveScaling(2.2)} color="#DB4437" />
      )}
      <Text style={styles.text}>Continue with Google</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: height(6.5),
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: ResponsiveScaling(1),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: width(3),
  },
  text: {
    color: '#111827',
    fontSize: ResponsiveScaling(2),
    fontWeight: '500',
  },
});
