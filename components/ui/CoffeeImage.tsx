import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface CoffeeImageProps {
  size?: number;
  color?: string;
  style?: any;
}

export default function CoffeeImage({ 
  size = 60, 
  color = '#D2691E',
  style 
}: CoffeeImageProps) {
  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Ionicons name="cafe" size={size * 0.7} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
});
