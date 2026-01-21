import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing } from '../../constants/theme';
import { useColorScheme } from '../../hooks/use-color-scheme';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  rightElement?: React.ReactNode;
  showStatusBar?: boolean;
}

export default function Header({
  title,
  showBack = false,
  onBackPress,
  rightElement,
  showStatusBar = true,
}: HeaderProps) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const insets = useSafeAreaInsets();

  return (
    <>
      {showStatusBar && (
        <StatusBar
          barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'}
          backgroundColor={theme.background}
        />
      )}
      <View 
        style={[
          styles.container, 
          { 
            backgroundColor: theme.background,
            paddingTop: Platform.OS === 'ios' ? insets.top : insets.top + 10,
          }
        ]}
      >
        <View style={styles.content}>
          {/* Left Section */}
          <View style={styles.leftSection}>
            {showBack ? (
              <TouchableOpacity
                style={styles.backButton}
                onPress={onBackPress}
                activeOpacity={0.7}
              >
                <Ionicons 
                  name="arrow-back" 
                  size={24} 
                  color={theme.text}
                />
              </TouchableOpacity>
            ) : (
              <View style={styles.timeContainer}>
                <Text style={[styles.time, { color: theme.text }]}>9:41</Text>
              </View>
            )}
          </View>

          {/* Center Section */}
          <View style={styles.centerSection}>
            {title && (
              <Text style={[styles.title, { color: theme.text }]}>
                {title}
              </Text>
            )}
          </View>

          {/* Right Section */}
          <View style={styles.rightSection}>
            {rightElement || <View style={styles.placeholder} />}
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: Spacing.sm,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    minHeight: 44,
  },
  leftSection: {
    flex: 1,
    alignItems: 'flex-start',
  },
  centerSection: {
    flex: 2,
    alignItems: 'center',
  },
  rightSection: {
    flex: 1,
    alignItems: 'flex-end',
  },
  backButton: {
    padding: Spacing.sm,
    marginLeft: -Spacing.sm,
  },
  timeContainer: {
    paddingLeft: Spacing.sm,
  },
  time: {
    ...Typography.body1,
    fontWeight: '600',
  },
  title: {
    ...Typography.h3,
  },
  placeholder: {
    width: 24,
    height: 24,
  },
});
