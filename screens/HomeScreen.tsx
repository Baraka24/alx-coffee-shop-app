import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, Coffee, CoffeeCategory } from '../types';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';
import { useColorScheme } from '../hooks/use-color-scheme';
import { coffeeData, categories, getFilteredCoffee } from '../data/coffeeData';
import Header from '../components/ui/Header';
import CoffeeCard from '../components/ui/CoffeeCard';

type HomeScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Home'>;
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const [selectedCategory, setSelectedCategory] = useState<CoffeeCategory>('All Coffee');
  const [searchQuery, setSearchQuery] = useState('');

  const handleCoffeePress = (coffee: Coffee) => {
    navigation.navigate('DetailItem', { coffee });
  };

  const filteredCoffee = getFilteredCoffee(selectedCategory).filter(coffee =>
    coffee.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderCoffeeItem = ({ item }: { item: Coffee }) => (
    <CoffeeCard coffee={item} onPress={handleCoffeePress} />
  );

  const renderCategoryItem = ({ item }: { item: CoffeeCategory }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        {
          backgroundColor: selectedCategory === item ? theme.primary : theme.surface,
          borderColor: theme.border,
        },
      ]}
      onPress={() => setSelectedCategory(item)}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.categoryText,
          {
            color: selectedCategory === item ? '#FFFFFF' : theme.text,
          },
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header showStatusBar />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Location Section */}
        <View style={styles.locationContainer}>
          <Text style={[styles.locationLabel, { color: theme.textSecondary }]}>
            Location
          </Text>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={16} color={theme.primary} />
            <Text style={[styles.locationText, { color: theme.text }]}>
              Bilzen, Tanjungbalai
            </Text>
            <TouchableOpacity>
              <Ionicons name="chevron-down" size={16} color={theme.text} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Ionicons name="search" size={20} color={theme.textLight} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search coffee"
            placeholderTextColor={theme.textLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Category Filters */}
        <View style={styles.categoryContainer}>
          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          />
        </View>

        {/* Coffee Grid */}
        <View style={styles.coffeeGrid}>
          <FlatList
            data={filteredCoffee}
            renderItem={renderCoffeeItem}
            keyExtractor={(item) => item.id}
            numColumns={2}
            showsVerticalScrollIndicator={false}
            columnWrapperStyle={styles.coffeeRow}
            contentContainerStyle={styles.coffeeList}
          />
        </View>
      </ScrollView>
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
  locationContainer: {
    marginBottom: Spacing.lg,
  },
  locationLabel: {
    ...Typography.caption,
    marginBottom: Spacing.xs,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    ...Typography.body1,
    marginLeft: Spacing.xs,
    marginRight: Spacing.sm,
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  searchInput: {
    flex: 1,
    marginLeft: Spacing.sm,
    ...Typography.body1,
  },
  categoryContainer: {
    marginBottom: Spacing.lg,
  },
  categoryList: {
    paddingRight: Spacing.lg,
  },
  categoryButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.sm,
    borderWidth: 1,
  },
  categoryText: {
    ...Typography.body2,
    fontWeight: '600',
  },
  coffeeGrid: {
    flex: 1,
  },
  coffeeList: {
    paddingBottom: Spacing.xl,
  },
  coffeeRow: {
    justifyContent: 'space-between',
  },
});
