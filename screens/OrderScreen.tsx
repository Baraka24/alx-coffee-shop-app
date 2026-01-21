import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList, DeliveryAddress } from '../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../constants/theme';
import { useColorScheme } from '../hooks/use-color-scheme';
import Header from '../components/ui/Header';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

type OrderScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Order'>;
  route: RouteProp<RootStackParamList, 'Order'>;
};

export default function OrderScreen({ navigation, route }: OrderScreenProps) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const { orderItem } = route.params;
  
  const [deliveryMethod, setDeliveryMethod] = useState<'deliver' | 'pickup'>('deliver');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');
  
  const deliveryAddress: DeliveryAddress = {
    street: '123 Coffee Street',
    city: 'Bilzen',
    state: 'Tanjungbalai',
    zipCode: '12345',
    fullAddress: '123 Coffee Street, Bilzen, Tanjungbalai 12345',
  };

  const deliveryFee = deliveryMethod === 'deliver' ? 2.50 : 0;
  const tax = orderItem.totalPrice * 0.1;
  const totalAmount = orderItem.totalPrice + deliveryFee + tax;

  const handlePlaceOrder = () => {
    navigation.navigate('Delivery', {
      orderItem,
      deliveryTime: 10, // 10 minutes
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header 
        title="Order"
        showBack 
        onBackPress={() => navigation.goBack()}
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Delivery Method */}
        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Delivery Method
          </Text>
          <View style={styles.deliveryOptions}>
            <TouchableOpacity
              style={[
                styles.deliveryOption,
                {
                  backgroundColor: deliveryMethod === 'deliver' ? theme.primary : theme.surface,
                  borderColor: deliveryMethod === 'deliver' ? theme.primary : theme.border,
                }
              ]}
              onPress={() => setDeliveryMethod('deliver')}
            >
              <Ionicons 
                name="bicycle" 
                size={24} 
                color={deliveryMethod === 'deliver' ? '#FFFFFF' : theme.text}
              />
              <Text style={[
                styles.deliveryText,
                { color: deliveryMethod === 'deliver' ? '#FFFFFF' : theme.text }
              ]}>
                Deliver
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.deliveryOption,
                {
                  backgroundColor: deliveryMethod === 'pickup' ? theme.primary : theme.surface,
                  borderColor: deliveryMethod === 'pickup' ? theme.primary : theme.border,
                }
              ]}
              onPress={() => setDeliveryMethod('pickup')}
            >
              <Ionicons 
                name="bag" 
                size={24} 
                color={deliveryMethod === 'pickup' ? '#FFFFFF' : theme.text}
              />
              <Text style={[
                styles.deliveryText,
                { color: deliveryMethod === 'pickup' ? '#FFFFFF' : theme.text }
              ]}>
                Pick Up
              </Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Delivery Address */}
        <Card style={styles.section}>
          <View style={styles.addressHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Delivery Address
            </Text>
            <TouchableOpacity>
              <Text style={[styles.editText, { color: theme.primary }]}>
                Edit Address
              </Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.addressInfo}>
            <Text style={[styles.addressText, { color: theme.textSecondary }]}>
              {deliveryAddress.fullAddress}
            </Text>
          </View>
          
          <TouchableOpacity style={styles.addNoteButton}>
            <Ionicons name="add" size={16} color={theme.primary} />
            <Text style={[styles.addNoteText, { color: theme.primary }]}>
              Add Note
            </Text>
          </TouchableOpacity>
        </Card>

        {/* Order Summary */}
        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Order Summary
          </Text>
          
          <View style={styles.orderItem}>
            <View style={[styles.coffeeIcon, { backgroundColor: theme.background }]}>
              <Ionicons name="cafe" size={20} color={theme.primary} />
            </View>
            <View style={styles.orderItemInfo}>
              <Text style={[styles.coffeeNameText, { color: theme.text }]}>
                {orderItem.coffee.name}
              </Text>
              <Text style={[styles.coffeeDetailsText, { color: theme.textSecondary }]}>
                {orderItem.coffee.tagline} • Size {orderItem.size} • Qty {orderItem.quantity}
              </Text>
            </View>
            <Text style={[styles.itemPriceText, { color: theme.text }]}>
              ${orderItem.totalPrice.toFixed(2)}
            </Text>
          </View>
        </Card>

        {/* Payment Summary */}
        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Payment Summary
          </Text>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>
              Subtotal
            </Text>
            <Text style={[styles.summaryValue, { color: theme.text }]}>
              ${orderItem.totalPrice.toFixed(2)}
            </Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>
              Delivery Fee
            </Text>
            <Text style={[styles.summaryValue, { color: theme.text }]}>
              ${deliveryFee.toFixed(2)}
            </Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>
              Tax (10%)
            </Text>
            <Text style={[styles.summaryValue, { color: theme.text }]}>
              ${tax.toFixed(2)}
            </Text>
          </View>
          
          <View style={[styles.summaryRow, styles.totalRow, { borderTopColor: theme.border }]}>
            <Text style={[styles.totalLabel, { color: theme.text }]}>
              Total
            </Text>
            <Text style={[styles.totalValue, { color: theme.primary }]}>
              ${totalAmount.toFixed(2)}
            </Text>
          </View>
        </Card>

        {/* Payment Method */}
        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Payment Method
          </Text>
          <View style={styles.paymentOptions}>
            <TouchableOpacity
              style={[
                styles.paymentOption,
                {
                  borderColor: paymentMethod === 'cash' ? theme.primary : theme.border,
                  backgroundColor: paymentMethod === 'cash' ? `${theme.primary}10` : theme.surface,
                }
              ]}
              onPress={() => setPaymentMethod('cash')}
            >
              <Ionicons 
                name="cash" 
                size={24} 
                color={paymentMethod === 'cash' ? theme.primary : theme.text}
              />
              <Text style={[
                styles.paymentText,
                { color: paymentMethod === 'cash' ? theme.primary : theme.text }
              ]}>
                Cash
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.paymentOption,
                {
                  borderColor: paymentMethod === 'card' ? theme.primary : theme.border,
                  backgroundColor: paymentMethod === 'card' ? `${theme.primary}10` : theme.surface,
                }
              ]}
              onPress={() => setPaymentMethod('card')}
            >
              <Ionicons 
                name="card" 
                size={24} 
                color={paymentMethod === 'card' ? theme.primary : theme.text}
              />
              <Text style={[
                styles.paymentText,
                { color: paymentMethod === 'card' ? theme.primary : theme.text }
              ]}>
                Card
              </Text>
            </TouchableOpacity>
          </View>
        </Card>
      </ScrollView>

      {/* Bottom Button */}
      <View style={[styles.bottomContainer, { backgroundColor: theme.surface, borderTopColor: theme.border }]}>
        <Button
          title="Order"
          onPress={handlePlaceOrder}
          style={styles.orderButton}
          size="large"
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
    paddingHorizontal: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.md,
  },
  deliveryOptions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  deliveryOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  deliveryText: {
    ...Typography.body2,
    fontWeight: '600',
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  editText: {
    ...Typography.body2,
    fontWeight: '600',
  },
  addressInfo: {
    marginBottom: Spacing.md,
  },
  addressText: {
    ...Typography.body1,
    lineHeight: 22,
  },
  addNoteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  addNoteText: {
    ...Typography.body2,
    fontWeight: '600',
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  coffeeIcon: {
    width: 40,
    height: 40,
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
    ...Typography.body1,
    fontWeight: '600',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  summaryLabel: {
    ...Typography.body1,
  },
  summaryValue: {
    ...Typography.body1,
    fontWeight: '600',
  },
  totalRow: {
    borderTopWidth: 1,
    paddingTop: Spacing.md,
    marginTop: Spacing.sm,
    marginBottom: 0,
  },
  totalLabel: {
    ...Typography.h3,
  },
  totalValue: {
    ...Typography.h3,
  },
  paymentOptions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  paymentOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    gap: Spacing.sm,
  },
  paymentText: {
    ...Typography.body2,
    fontWeight: '600',
  },
  bottomContainer: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderTopWidth: 1,
    ...Shadows.small,
  },
  orderButton: {
    width: '100%',
  },
});
