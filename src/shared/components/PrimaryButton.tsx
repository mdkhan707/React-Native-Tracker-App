import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { height, ResponsiveScaling, width } from '@/shared/utils/responsive';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  isLoading?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
}

export default function PrimaryButton({
  title,
  onPress,
  isLoading = false,
  icon,
}: PrimaryButtonProps) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      disabled={isLoading}
      activeOpacity={0.8}
    >
      {isLoading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <>
          {icon && (
            <Ionicons
              name={icon}
              size={ResponsiveScaling(2.2)}
              color="#fff"
              style={styles.icon}
            />
          )}
          <Text style={styles.text}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: height(7.5),
    backgroundColor: '#3B5BDB',
    borderRadius: ResponsiveScaling(1.3),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
    paddingHorizontal: width(5),
    gap: width(2),
  },
  icon: {},
  text: {
    color: '#ffffff',
    fontSize: ResponsiveScaling(2.2),
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
