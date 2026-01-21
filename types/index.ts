// types/index.ts
export interface Coffee {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image?: string;
  description?: string;
  category: CoffeeCategory;
  rating?: number;
  ingredients?: string[];
}

export interface OrderItem {
  coffee: Coffee;
  size: CoffeeSize;
  quantity: number;
  totalPrice: number;
}

export interface DeliveryAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  fullAddress: string;
}

export interface CourierInfo {
  name: string;
  title: string;
  rating: number;
  avatar?: string;
}

export type CoffeeCategory = 'All Coffee' | 'Machiatto' | 'Latte' | 'Americano';
export type CoffeeSize = 'S' | 'M' | 'L';
export type ScreenNames = 'Onboarding' | 'Home' | 'DetailItem' | 'Order' | 'Delivery';

export type RootStackParamList = {
  Onboarding: undefined;
  Home: undefined;
  DetailItem: {
    coffee: Coffee;
  };
  Order: {
    orderItem: OrderItem;
  };
  Delivery: {
    orderItem: OrderItem;
    deliveryTime: number;
  };
};
