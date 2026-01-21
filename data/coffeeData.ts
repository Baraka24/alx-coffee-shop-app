import { Coffee, CoffeeCategory } from '../types';

export const coffeeData: Coffee[] = [
  {
    id: '1',
    name: 'Caffe Mocha',
    tagline: 'Deep Foam',
    price: 4.53,
    category: 'Latte',
    description: 'A delightful combination of rich espresso, creamy steamed milk, and decadent chocolate. Perfect for those who love the balance of coffee and sweetness. Our signature deep foam creates a luxurious texture that melts perfectly on your tongue.',
    rating: 4.8,
    ingredients: ['Espresso', 'Steamed Milk', 'Chocolate Syrup', 'Whipped Cream'],
  },
  {
    id: '2',
    name: 'Flat White',
    tagline: 'Espresso',
    price: 3.53,
    category: 'Latte',
    description: 'A smooth and creamy coffee experience with bold espresso and perfectly steamed milk. Originated from Australia, this coffee offers a strong coffee flavor with a silky texture that coffee purists absolutely love.',
    rating: 4.6,
    ingredients: ['Double Shot Espresso', 'Steamed Milk', 'Microfoam'],
  },
  {
    id: '3',
    name: 'Cappuccino',
    tagline: 'Classic Foam',
    price: 3.99,
    category: 'Machiatto',
    description: 'Traditional Italian coffee with equal parts espresso, steamed milk, and milk foam. The perfect balance of strong coffee flavor and creamy texture, topped with our signature foam art.',
    rating: 4.7,
    ingredients: ['Espresso', 'Steamed Milk', 'Milk Foam'],
  },
  {
    id: '4',
    name: 'Americano',
    tagline: 'Bold & Strong',
    price: 2.99,
    category: 'Americano',
    description: 'Pure espresso diluted with hot water to create a rich, full-bodied coffee. Perfect for those who appreciate the pure taste of coffee without any additions.',
    rating: 4.4,
    ingredients: ['Double Shot Espresso', 'Hot Water'],
  },
  {
    id: '5',
    name: 'Latte Macchiato',
    tagline: 'Layered Perfection',
    price: 4.25,
    category: 'Machiatto',
    description: 'Beautifully layered coffee drink with steamed milk marked by espresso. The visual appeal matches the incredible taste, creating an Instagram-worthy coffee experience.',
    rating: 4.5,
    ingredients: ['Espresso', 'Steamed Milk', 'Milk Foam'],
  },
  {
    id: '6',
    name: 'Vanilla Latte',
    tagline: 'Sweet Harmony',
    price: 4.75,
    category: 'Latte',
    description: 'Smooth espresso combined with steamed milk and premium vanilla syrup. The perfect balance of coffee strength and sweet vanilla creates a comforting and indulgent experience.',
    rating: 4.9,
    ingredients: ['Espresso', 'Steamed Milk', 'Vanilla Syrup', 'Milk Foam'],
  },
];

export const categories: CoffeeCategory[] = [
  'All Coffee',
  'Machiatto',
  'Latte',
  'Americano',
];

export const getFilteredCoffee = (category: CoffeeCategory): Coffee[] => {
  if (category === 'All Coffee') {
    return coffeeData;
  }
  return coffeeData.filter(coffee => coffee.category === category);
};
