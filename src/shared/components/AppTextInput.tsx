import React, { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { height, ResponsiveScaling, width } from '@/shared/utils/responsive';

interface AppTextInputProps extends TextInputProps {
  icon: keyof typeof Ionicons.glyphMap;
  secureTextEntry?: boolean;
}

export default function AppTextInput({
  icon,
  secureTextEntry,
  ...props
}: AppTextInputProps) {
  const [isSecure, setIsSecure] = useState(secureTextEntry ?? false);

  return (
    <View style={styles.container}>
      <Ionicons
        name={icon}
        size={ResponsiveScaling(2)}
        color="#9CA3AF"
        style={styles.icon}
      />
      <TextInput
        style={styles.input}
        placeholderTextColor="#9CA3AF"
        secureTextEntry={isSecure}
        autoCapitalize="none"
        {...props}
      />
      {secureTextEntry && (
        <TouchableOpacity onPress={() => setIsSecure(!isSecure)}>
          <Ionicons
            name={isSecure ? 'eye-off-outline' : 'eye-outline'}
            size={ResponsiveScaling(2)}
            color="#9CA3AF"
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: ResponsiveScaling(1),
    paddingHorizontal: width(3),
    height: height(4.8),
    backgroundColor: '#F9FAFB',
  },
  icon: {
    marginRight: width(2),
  },
  input: {
    flex: 1,
    fontSize: ResponsiveScaling(1.5),
    color: '#111827',
  },
});
