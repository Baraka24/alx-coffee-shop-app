import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Coffee } from '../../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { useColorScheme } from '../../hooks/use-color-scheme';
import Card from './Card';

interface CoffeeCardProps {
  coffee: Coffee;
  onPress: (coffee: Coffee) => void;
}

const { width } = Dimensions.get('window');
const cardWidth = (width - Spacing.lg * 3) / 2;

export default function CoffeeCard({ coffee, onPress }: CoffeeCardProps) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  return (
    <TouchableOpacity
      style={[styles.container, { width: cardWidth }]}
      onPress={() => onPress(coffee)}
      activeOpacity={0.8}
    >
      <Card style={styles.card} padding="md">
        {/* Coffee Cup Icon */}
        <View style={[styles.imageContainer, { backgroundColor: theme.background }]}>
          <Ionicons 
            name="cafe" 
            size={40} 
            color={theme.primary}
          />
        </View>

        {/* Coffee Info */}
        <View style={styles.infoContainer}>
          <Text style={[styles.name, { color: theme.text }]}>
            {coffee.name}
          </Text>
          <Text style={[styles.tagline, { color: theme.textSecondary }]}>
            {coffee.tagline}
          </Text>
          
          {/* Rating */}
          {coffee.rating && (
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={12} color="#FFD700" />
              <Text style={[styles.rating, { color: theme.textSecondary }]}>
                {coffee.rating}
              </Text>
            </View>
          )}

          {/* Price */}
          <View style={styles.priceContainer}>
            <Text style={[styles.price, { color: theme.primary }]}>
              ${coffee.price.toFixed(2)}
            </Text>
            <TouchableOpacity style={[styles.addButton, { backgroundColor: theme.primary }]}>
              <Ionicons name="add" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  card: {
    padding: Spacing.sm,
  },
  imageContainer: {
    height: 80,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    ...Typography.h3,
    fontSize: 16,
    marginBottom: Spacing.xs,
  },
  tagline: {
    ...Typography.caption,
    marginBottom: Spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  rating: {
    ...Typography.caption,
    marginLeft: Spacing.xs,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    ...Typography.h3,
    fontSize: 18,
  },
  addButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
