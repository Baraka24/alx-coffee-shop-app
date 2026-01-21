import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList, CoffeeSize, OrderItem } from '../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../constants/theme';
import { useColorScheme } from '../hooks/use-color-scheme';
import Header from '../components/ui/Header';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

type DetailItemScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'DetailItem'>;
  route: RouteProp<RootStackParamList, 'DetailItem'>;
};

const { height } = Dimensions.get('window');

export default function DetailItemScreen({ navigation, route }: DetailItemScreenProps) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const { coffee } = route.params;
  
  const [selectedSize, setSelectedSize] = useState<CoffeeSize>('M');
  const [isHot, setIsHot] = useState(true);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const sizes: CoffeeSize[] = ['S', 'M', 'L'];
  
  const getSizePrice = (size: CoffeeSize): number => {
    const multiplier = size === 'S' ? 0.8 : size === 'M' ? 1 : 1.2;
    return coffee.price * multiplier;
  };

  const handleSizeSelect = (size: CoffeeSize) => {
    setSelectedSize(size);
  };

  const handleBuyNow = () => {
    const orderItem: OrderItem = {
      coffee,
      size: selectedSize,
      quantity,
      totalPrice: getSizePrice(selectedSize) * quantity,
    };
    navigation.navigate('Order', { orderItem });
  };

  const truncatedDescription = coffee.description?.slice(0, 120) + '...';
  const displayDescription = showFullDescription ? coffee.description : truncatedDescription;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header 
        showBack 
        onBackPress={() => navigation.goBack()}
        rightElement={
          <TouchableOpacity style={styles.heartButton}>
            <Ionicons name="heart-outline" size={24} color={theme.text} />
          </TouchableOpacity>
        }
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Coffee Image */}
        <View style={[styles.imageContainer, { backgroundColor: theme.primary }]}>
          <Text style={styles.imageText}>☕</Text>
        </View>

        {/* Coffee Info */}
        <View style={styles.infoContainer}>
          <View style={styles.titleRow}>
            <View style={styles.titleContainer}>
              <Text style={[styles.title, { color: theme.text }]}>
                {coffee.name}
              </Text>
              <Text style={[styles.tagline, { color: theme.textSecondary }]}>
                {coffee.tagline}
              </Text>
            </View>
            
            {/* Hot/Ice Toggle */}
            <View style={styles.temperatureContainer}>
              <TouchableOpacity
                style={[
                  styles.temperatureButton,
                  { 
                    backgroundColor: isHot ? theme.primary : theme.surface,
                    borderColor: theme.border,
                  }
                ]}
                onPress={() => setIsHot(true)}
              >
                <Text style={[
                  styles.temperatureText,
                  { color: isHot ? '#FFFFFF' : theme.text }
                ]}>
                  Hot
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.temperatureButton,
                  { 
                    backgroundColor: !isHot ? theme.primary : theme.surface,
                    borderColor: theme.border,
                  }
                ]}
                onPress={() => setIsHot(false)}
              >
                <Text style={[
                  styles.temperatureText,
                  { color: !isHot ? '#FFFFFF' : theme.text }
                ]}>
                  Ice
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Rating */}
          {coffee.rating && (
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={16} color="#FFD700" />
              <Text style={[styles.rating, { color: theme.textSecondary }]}>
                {coffee.rating} (230)
              </Text>
            </View>
          )}

          {/* Description */}
          <View style={styles.descriptionContainer}>
            <Text style={[styles.descriptionTitle, { color: theme.text }]}>
              Description
            </Text>
            <Text style={[styles.description, { color: theme.textSecondary }]}>
              {displayDescription}
            </Text>
            <TouchableOpacity onPress={() => setShowFullDescription(!showFullDescription)}>
              <Text style={[styles.readMore, { color: theme.primary }]}>
                {showFullDescription ? 'Read Less' : 'Read More'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Size Selector */}
          <View style={styles.sizeContainer}>
            <Text style={[styles.sizeTitle, { color: theme.text }]}>
              Size
            </Text>
            <View style={styles.sizeOptions}>
              {sizes.map((size) => (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.sizeButton,
                    {
                      backgroundColor: selectedSize === size ? theme.primary : theme.surface,
                      borderColor: selectedSize === size ? theme.primary : theme.border,
                    }
                  ]}
                  onPress={() => handleSizeSelect(size)}
                >
                  <Text style={[
                    styles.sizeText,
                    { color: selectedSize === size ? '#FFFFFF' : theme.text }
                  ]}>
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Section */}
      <View style={[styles.bottomContainer, { backgroundColor: theme.surface, borderTopColor: theme.border }]}>
        <View style={styles.priceContainer}>
          <Text style={[styles.priceLabel, { color: theme.textSecondary }]}>
            Price
          </Text>
          <Text style={[styles.price, { color: theme.primary }]}>
            ${getSizePrice(selectedSize).toFixed(2)}
          </Text>
        </View>
        <Button
          title="Buy Now"
          onPress={handleBuyNow}
          style={styles.buyButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  heartButton: {
    padding: Spacing.sm,
    marginRight: -Spacing.sm,
  },
  imageContainer: {
    height: height * 0.3,
    margin: Spacing.lg,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.medium,
  },
  imageText: {
    fontSize: 100,
  },
  infoContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    ...Typography.h2,
    marginBottom: Spacing.xs,
  },
  tagline: {
    ...Typography.body1,
  },
  temperatureContainer: {
    flexDirection: 'row',
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  temperatureButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
  },
  temperatureText: {
    ...Typography.body2,
    fontWeight: '600',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  rating: {
    ...Typography.body2,
    marginLeft: Spacing.xs,
  },
  descriptionContainer: {
    marginBottom: Spacing.lg,
  },
  descriptionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.sm,
  },
  description: {
    ...Typography.body1,
    lineHeight: 22,
    marginBottom: Spacing.sm,
  },
  readMore: {
    ...Typography.body2,
    fontWeight: '600',
  },
  sizeContainer: {
    marginBottom: Spacing.xl,
  },
  sizeTitle: {
    ...Typography.h3,
    marginBottom: Spacing.md,
  },
  sizeOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  sizeButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizeText: {
    ...Typography.h3,
  },
  bottomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderTopWidth: 1,
    ...Shadows.small,
  },
  priceContainer: {
    flex: 1,
  },
  priceLabel: {
    ...Typography.caption,
    marginBottom: Spacing.xs,
  },
  price: {
    ...Typography.h2,
  },
  buyButton: {
    flex: 1.5,
    marginLeft: Spacing.lg,
  },
});
