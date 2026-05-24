// src/navigation/TabNavigator.tsx
import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

import { HomeScreen } from '../screens/home/HomeScreen';
import { LearnScreen } from '../screens/learn/LearnScreen';
import { SpeakScreen } from '../screens/speak/SpeakScreen';
import { CommunityScreen } from '../screens/community/CommunityScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { Colors, Typography, Spacing, Radius, Shadow } from '../utils/theme';

const { width } = Dimensions.get('window');

const TABS = [
  { id: 'home', label: 'Home', icon: '🏠', activeIcon: '🏠' },
  { id: 'learn', label: 'Learn', icon: '📚', activeIcon: '📚' },
  { id: 'speak', label: 'Speak', icon: '🎤', activeIcon: '🎤', featured: true },
  { id: 'community', label: 'Community', icon: '🌍', activeIcon: '🌍' },
  { id: 'profile', label: 'Profile', icon: '👤', activeIcon: '👤' },
];

export function TabNavigator() {
  const [activeTab, setActiveTab] = useState('home');
  const tabScales = useRef(TABS.map(() => new Animated.Value(1))).current;

  const switchTab = (id: string, index: number) => {
    if (id === activeTab) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setActiveTab(id);

    Animated.sequence([
      Animated.timing(tabScales[index], {
        toValue: 0.85,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.spring(tabScales[index], {
        toValue: 1,
        tension: 200,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            onStartSpeaking={() => switchTab('speak', 2)}
            onGoToLearn={() => switchTab('learn', 1)}
          />
        );
      case 'learn':
        return <LearnScreen onStartLesson={() => switchTab('speak', 2)} />;
      case 'speak':
        return <SpeakScreen />;
      case 'community':
        return <CommunityScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Screen content */}
      <View style={styles.screen}>{renderScreen()}</View>

      {/* Bottom Tab Bar */}
      <View style={styles.tabBarWrapper}>
        <LinearGradient
          colors={['rgba(10,14,26,0)', 'rgba(10,14,26,0.98)']}
          style={styles.tabBarGradient}
          pointerEvents="none"
        />
        <View style={styles.tabBar}>
          <LinearGradient
            colors={['#1A2235', '#111827']}
            style={styles.tabBarInner}
          >
            {TABS.map((tab, index) => {
              const isActive = activeTab === tab.id;

              if (tab.featured) {
                return (
                  <TouchableOpacity
                    key={tab.id}
                    onPress={() => switchTab(tab.id, index)}
                    activeOpacity={0.85}
                    style={styles.tabItem}
                  >
                    <Animated.View style={[
                      styles.featuredButton,
                      { transform: [{ scale: tabScales[index] }] },
                    ]}>
                      <LinearGradient
                        colors={Colors.gradientPrimary as [string, string]}
                        style={styles.featuredGradient}
                      >
                        <Text style={styles.featuredIcon}>{tab.icon}</Text>
                      </LinearGradient>
                    </Animated.View>
                    <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                      {tab.label}
                    </Text>
                  </TouchableOpacity>
                );
              }

              return (
                <TouchableOpacity
                  key={tab.id}
                  onPress={() => switchTab(tab.id, index)}
                  activeOpacity={0.7}
                  style={styles.tabItem}
                >
                  <Animated.View style={{ transform: [{ scale: tabScales[index] }] }}>
                    <View style={[styles.tabIconWrapper, isActive && styles.tabIconActive]}>
                      <Text style={[styles.tabIcon, isActive && styles.tabIconActiveText]}>
                        {tab.icon}
                      </Text>
                    </View>
                  </Animated.View>
                  <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </LinearGradient>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgDark },
  screen: { flex: 1 },
  tabBarWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabBarGradient: {
    height: 20,
    position: 'absolute',
    top: -20,
    left: 0,
    right: 0,
  },
  tabBar: {
    paddingHorizontal: Spacing.base,
    paddingBottom: Platform.OS === 'ios' ? Spacing.xl : Spacing.md,
    paddingTop: Spacing.sm,
    backgroundColor: 'transparent',
  },
  tabBarInner: {
    flexDirection: 'row',
    borderRadius: Radius['2xl'],
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    ...Shadow.md,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  tabIconWrapper: {
    width: 40,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconActive: {
    backgroundColor: Colors.primary + '25',
  },
  tabIcon: {
    fontSize: 22,
    opacity: 0.5,
  },
  tabIconActiveText: {
    opacity: 1,
  },
  tabLabel: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 10,
    color: Colors.textMuted,
  },
  tabLabelActive: {
    color: Colors.primary,
  },
  featuredButton: {
    width: 52,
    height: 48,
    borderRadius: 18,
    overflow: 'hidden',
    ...Shadow.glow,
  },
  featuredGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredIcon: { fontSize: 24 },
});
