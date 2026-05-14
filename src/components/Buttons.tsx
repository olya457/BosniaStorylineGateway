import React from 'react';
import {Pressable, StyleProp, StyleSheet, Text, ViewStyle} from 'react-native';
import {colors, fonts, shadow} from '../theme/tokens';

type ButtonProps = {
  label: string;
  onPress: () => void;
  tone?: 'blue' | 'gold' | 'danger' | 'ghost';
  icon?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  onPress,
  tone = 'blue',
  icon,
  disabled,
  style,
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({pressed}) => [
        styles.button,
        styles[tone],
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}>
      <Text style={[styles.label, tone === 'gold' && styles.goldLabel]}>
        {icon ? `${icon}  ` : ''}
        {label}
      </Text>
    </Pressable>
  );
}

type CircleButtonProps = {
  icon: string;
  onPress: () => void;
  active?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function CircleButton({
  icon,
  onPress,
  active,
  style,
}: CircleButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({pressed}) => [
        styles.circle,
        active && styles.circleActive,
        pressed && styles.pressed,
        style,
      ]}>
      <Text style={styles.circleIcon}>{icon}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    borderWidth: 1,
    ...shadow,
  },
  blue: {
    backgroundColor: colors.navy,
    borderColor: 'rgba(47, 140, 255, 0.42)',
  },
  gold: {
    backgroundColor: colors.goldSoft,
    borderColor: 'rgba(255, 255, 255, 0.22)',
  },
  danger: {
    backgroundColor: colors.danger,
    borderColor: 'rgba(255, 255, 255, 0.16)',
  },
  ghost: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  label: {
    color: colors.white,
    fontFamily: fonts.body,
    fontWeight: '700',
    fontSize: 16,
  },
  goldLabel: {
    color: colors.black,
  },
  disabled: {
    opacity: 0.55,
  },
  pressed: {
    transform: [{scale: 0.98}],
    opacity: 0.86,
  },
  circle: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleActive: {
    backgroundColor: 'rgba(224, 173, 55, 0.22)',
    borderColor: 'rgba(224, 173, 55, 0.72)',
  },
  circleIcon: {
    fontSize: 20,
  },
});
