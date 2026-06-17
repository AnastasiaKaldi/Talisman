import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/Colors';
import { FontFamilies, FontSizes } from '../../constants/Fonts';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  loading,
  disabled,
  icon,
  style,
}: ButtonProps) {
  const sizeStyles = {
    sm: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
    md: { paddingVertical: 12, paddingHorizontal: 24, borderRadius: 12 },
    lg: { paddingVertical: 16, paddingHorizontal: 32, borderRadius: 16 },
  }[size];

  const textSizes = { sm: FontSizes.sm, md: FontSizes.base, lg: FontSizes.md };

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        style={style}
      >
        <LinearGradient
          colors={[Colors.lightGold, '#D4A843']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.base, sizeStyles, (disabled || loading) && styles.disabled]}
        >
          {loading ? (
            <ActivityIndicator size="small" color={Colors.midnightViolet} />
          ) : (
            <View style={styles.row}>
              {icon && <View style={styles.iconWrapper}>{icon}</View>}
              <Text style={[styles.primaryText, { fontSize: textSizes[size] }]}>{label}</Text>
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  const variantStyle: ViewStyle = {
    secondary: { backgroundColor: Colors.darkSlateGreen, borderWidth: 0 },
    ghost: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: Colors.fern },
    danger: { backgroundColor: Colors.error, borderWidth: 0 },
  }[variant] ?? {};

  const textColor = {
    secondary: Colors.limeCream,
    ghost: Colors.fern,
    danger: Colors.limeCream,
  }[variant] ?? Colors.limeCream;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[styles.base, sizeStyles, variantStyle, (disabled || loading) && styles.disabled, style]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <View style={styles.row}>
          {icon && <View style={styles.iconWrapper}>{icon}</View>}
          <Text style={[styles.text, { fontSize: textSizes[size], color: textColor }]}>{label}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.5 },
  row: { flexDirection: 'row', alignItems: 'center' },
  iconWrapper: { marginRight: 8 },
  primaryText: {
    fontFamily: FontFamilies.bodySemiBold,
    color: Colors.midnightViolet,
    letterSpacing: 0.5,
  },
  text: {
    fontFamily: FontFamilies.bodySemiBold,
    letterSpacing: 0.5,
  },
});
