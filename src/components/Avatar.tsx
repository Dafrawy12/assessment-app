import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// A rich palette that stays harmonious together
const COLORS = [
  '#4F46E5', // indigo
  '#7C3AED', // violet
  '#DB2777', // pink
  '#DC2626', // red
  '#D97706', // amber
  '#059669', // emerald
  '#0891B2', // cyan
  '#2563EB', // blue
  '#EA580C', // orange
  '#7E22CE', // purple
];

// Same name → same color every time (deterministic hash)
function getColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
    hash |= 0; // keep it a 32-bit int
  }
  return COLORS[Math.abs(hash) % COLORS.length];
}

// "Gati Nayar" → "GN", "Alice" → "AL"
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

interface AvatarProps {
  name: string;
  size?: number;
}

export function Avatar({ name, size = 44 }: AvatarProps) {
  const backgroundColor = getColor(name);
  const initials = getInitials(name);
  const fontSize = Math.round(size * 0.36);

  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor },
      ]}
    >
      <Text style={[styles.initials, { fontSize }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
