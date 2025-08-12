import React from 'react';
import { Pressable, Text } from 'react-native';

export type ButtonProps = {
  title?: string;
  onPress?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
};

export default function Button({ title, onPress, disabled, variant = 'primary', className }: ButtonProps) {
  const base =
    'rounded-xl px-4 py-3 items-center justify-center flex-row';
  const variants: Record<string, string> = {
    primary: disabled ? 'bg-blue-300' : 'bg-blue-600',
    secondary: disabled ? 'bg-slate-300' : 'bg-slate-700',
    ghost: 'bg-transparent',
  };
  const textColor = variant === 'ghost' ? 'text-blue-600' : 'text-white';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className ?? ''}`}
    >
      {title ? <Text className={`font-semibold ${textColor}`}>{title}</Text> : null}
    </Pressable>
  );
}
