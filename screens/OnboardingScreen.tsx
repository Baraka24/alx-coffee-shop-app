import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Dimensions,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { Colors, Typography, Spacing } from '../constants/theme';
import { useColorScheme } from '../hooks/use-color-scheme';
import Header from '../components/ui/Header';
import Button from '../components/ui/Button';

type OnboardingScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Onboarding'>;
};

const { height } = Dimensions.get('window');

export default function OnboardingScreen({ navigation }: OnboardingScreenProps) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const handleGetStarted = () => {
    navigation.navigate('Home');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header showStatusBar />
      
      <View style={styles.content}>
        {/* Coffee Image Background Placeholder */}
        <View style={[styles.imageContainer, { backgroundColor: theme.primary }]}>
          <Text style={styles.imageText}>☕</Text>
        </View>

        {/* Title and Subtitle */}
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: theme.text }]}>
            Fall in Love with Coffee in Blissful Delight!
          </Text>
          
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Welcome to our cozy coffee corner, where every cup is a delightful for you.
          </Text>
        </View>

        {/* Get Started Button */}
        <View style={styles.buttonContainer}>
          <Button
            title="Get Started"
            onPress={handleGetStarted}
            size="large"
            style={styles.button}
          />
        </View>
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
    justifyContent: 'space-between',
    paddingBottom: Spacing.xl,
  },
  imageContainer: {
    flex: 1,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Spacing.xl,
    minHeight: height * 0.4,
  },
  imageText: {
    fontSize: 80,
  },
  textContainer: {
    paddingVertical: Spacing.xl,
  },
  title: {
    ...Typography.h1,
    fontSize: 32,
    textAlign: 'center',
    marginBottom: Spacing.lg,
    lineHeight: 38,
  },
  subtitle: {
    ...Typography.body1,
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    paddingTop: Spacing.lg,
  },
  button: {
    width: '100%',
  },
});
