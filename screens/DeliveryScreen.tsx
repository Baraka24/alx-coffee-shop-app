import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList, CourierInfo } from '../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../constants/theme';
import { useColorScheme } from '../hooks/use-color-scheme';
import Header from '../components/ui/Header';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

type DeliveryScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Delivery'>;
  route: RouteProp<RootStackParamList, 'Delivery'>;
};

const { width, height } = Dimensions.get('window');

export default function DeliveryScreen({ navigation, route }: DeliveryScreenProps) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const { orderItem, deliveryTime } = route.params;
  
  const [timeLeft, setTimeLeft] = useState(deliveryTime);
  const [deliveryStatus, setDeliveryStatus] = useState<'preparing' | 'on_way' | 'delivered'>('preparing');
  const progressAnimation = new Animated.Value(0);
  
  const courier: CourierInfo = {
    name: 'Brooklyn Simmons',
    title: 'Personal Courier',
    rating: 4.8,
  };

  useEffect(() => {
    // Countdown timer
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setDeliveryStatus('delivered');
          return 0;
        }
        return prev - 1;
      });
    }, 60000); // Update every minute

    // Progress animation
    Animated.timing(progressAnimation, {
      toValue: 1,
      duration: deliveryTime * 60000, // Convert minutes to milliseconds
      useNativeDriver: false,
    }).start();

    // Update status based on time
    if (timeLeft <= 5) {
      setDeliveryStatus('on_way');
    }

    return () => clearInterval(timer);
  }, []);

  const handleBackToHome = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  const getStatusMessage = () => {
    switch (deliveryStatus) {
      case 'preparing':
        return 'Your order is being prepared with love and care!';
      case 'on_way':
        return 'Your coffee is on its way to you!';
      case 'delivered':
        return 'Your coffee has been delivered! Enjoy!';
      default:
        return 'Processing your order...';
    }
  };

  const getStatusIcon = () => {
    switch (deliveryStatus) {
      case 'preparing':
        return 'restaurant';
      case 'on_way':
        return 'bicycle';
      case 'delivered':
        return 'checkmark-circle';
      default:
        return 'time';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header showStatusBar />
      
      <View style={styles.content}>
        {/* Delivery Map Placeholder */}
        <View style={[styles.mapContainer, { backgroundColor: theme.accent }]}>
          <View style={styles.mapContent}>
            <Ionicons name="location" size={40} color="#FFFFFF" />
            <Text style={styles.mapText}>Delivery Route</Text>
            
            {/* Progress Bar */}
            <View style={[styles.progressContainer, { backgroundColor: theme.surface }]}>
              <Animated.View
                style={[
                  styles.progressBar,
                  {
                    backgroundColor: theme.primary,
                    width: progressAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0%', '100%'],
                    }),
                  },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Delivery Info */}
        <Card style={styles.deliveryInfoCard}>
          <View style={styles.timeContainer}>
            <View style={[styles.statusIconContainer, { backgroundColor: theme.primary }]}>
              <Ionicons name={getStatusIcon()} size={24} color="#FFFFFF" />
            </View>
            <View style={styles.timeInfo}>
              <Text style={[styles.timeTitle, { color: theme.text }]}>
                {timeLeft > 0 ? `${timeLeft} minutes left` : 'Delivered!'}
              </Text>
              <Text style={[styles.timeSubtitle, { color: theme.textSecondary }]}>
                Delivery to: 123 Coffee Street, Bilzen
              </Text>
            </View>
          </View>
          
          <Text style={[styles.statusMessage, { color: theme.textSecondary }]}>
            {getStatusMessage()}
          </Text>
        </Card>

        {/* Order Details */}
        <Card style={styles.orderCard}>
          <Text style={[styles.orderTitle, { color: theme.text }]}>
            Your Order
          </Text>
          
          <View style={styles.orderItem}>
            <View style={[styles.coffeeIcon, { backgroundColor: theme.background }]}>
              <Ionicons name="cafe" size={24} color={theme.primary} />
            </View>
            <View style={styles.orderItemInfo}>
              <Text style={[styles.coffeeNameText, { color: theme.text }]}>
                {orderItem.coffee.name}
              </Text>
              <Text style={[styles.coffeeDetailsText, { color: theme.textSecondary }]}>
                {orderItem.coffee.tagline} • Size {orderItem.size}
              </Text>
            </View>
            <Text style={[styles.itemPriceText, { color: theme.primary }]}>
              ${orderItem.totalPrice.toFixed(2)}
            </Text>
          </View>
        </Card>

        {/* Courier Info */}
        <Card style={styles.courierCard}>
          <View style={styles.courierHeader}>
            <View style={[styles.courierAvatar, { backgroundColor: theme.primary }]}>
              <Ionicons name="person" size={24} color="#FFFFFF" />
            </View>
            <View style={styles.courierInfo}>
              <Text style={[styles.courierName, { color: theme.text }]}>
                {courier.name}
              </Text>
              <Text style={[styles.courierTitle, { color: theme.textSecondary }]}>
                {courier.title}
              </Text>
            </View>
            <View style={styles.courierRating}>
              <Ionicons name="star" size={16} color="#FFD700" />
              <Text style={[styles.ratingText, { color: theme.textSecondary }]}>
                {courier.rating}
              </Text>
            </View>
          </View>
          
          <View style={styles.courierActions}>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Ionicons name="call" size={20} color={theme.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Ionicons name="chatbubble" size={20} color={theme.primary} />
            </TouchableOpacity>
          </View>
        </Card>
      </View>

      {/* Bottom Button */}
      <View style={[styles.bottomContainer, { backgroundColor: theme.surface, borderTopColor: theme.border }]}>
        {deliveryStatus === 'delivered' ? (
          <Button
            title="Back to Home"
            onPress={handleBackToHome}
            style={styles.bottomButton}
            size="large"
          />
        ) : (
          <Button
            title="Track Order"
            onPress={() => {}}
            variant="outline"
            style={styles.bottomButton}
            size="large"
          />
        )}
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
    paddingHorizontal: Spacing.lg,
  },
  mapContainer: {
    height: height * 0.25,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
    ...Shadows.medium,
  },
  mapContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  mapText: {
    color: '#FFFFFF',
    ...Typography.h3,
    marginTop: Spacing.md,
    marginBottom: Spacing.lg,
  },
  progressContainer: {
    width: '80%',
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
  deliveryInfoCard: {
    marginBottom: Spacing.lg,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  statusIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  timeInfo: {
    flex: 1,
  },
  timeTitle: {
    ...Typography.h3,
    marginBottom: Spacing.xs,
  },
  timeSubtitle: {
    ...Typography.body2,
  },
  statusMessage: {
    ...Typography.body1,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  orderCard: {
    marginBottom: Spacing.lg,
  },
  orderTitle: {
    ...Typography.h3,
    marginBottom: Spacing.md,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  coffeeIcon: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderItemInfo: {
    flex: 1,
  },
  coffeeNameText: {
    ...Typography.body1,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  coffeeDetailsText: {
    ...Typography.caption,
  },
  itemPriceText: {
    ...Typography.h3,
  },
  courierCard: {
    marginBottom: Spacing.lg,
  },
  courierHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  courierAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  courierInfo: {
    flex: 1,
  },
  courierName: {
    ...Typography.body1,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  courierTitle: {
    ...Typography.caption,
  },
  courierRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  ratingText: {
    ...Typography.caption,
  },
  courierActions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomContainer: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderTopWidth: 1,
    ...Shadows.small,
  },
  bottomButton: {
    width: '100%',
  },
});
