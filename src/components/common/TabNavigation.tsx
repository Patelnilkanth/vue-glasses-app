import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../../constants/theme';

export type TabId = 'dashboard' | 'shortcuts' | 'audio' | 'settings';

interface TabNavigationProps {
  currentTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({
  currentTab,
  onSelectTab,
}) => {
  const tabs: { id: TabId; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Glasses', icon: '👓' },
    { id: 'shortcuts', label: 'Shortcuts', icon: '⚡' },
    { id: 'audio', label: 'Sound', icon: '🎚️' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  const handlePress = (id: TabId) => {
    try {
      Haptics.selectionAsync();
    } catch (e) {}
    onSelectTab(id);
  };

  return (
    <View style={styles.tabBar}>
      {tabs.map((tab) => {
        const isActive = currentTab === tab.id;
        return (
          <Pressable
            key={tab.id}
            style={styles.tabItem}
            onPress={() => handlePress(tab.id)}
          >
            <View style={[styles.iconContainer, isActive && styles.iconActive]}>
              <Text style={styles.tabIcon}>{tab.icon}</Text>
            </View>
            <Text style={[styles.tabLabel, isActive && styles.labelActive]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 74,
    backgroundColor: 'rgba(12, 14, 21, 0.94)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 16,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  iconContainer: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconActive: {
    backgroundColor: 'rgba(78, 117, 255, 0.2)',
  },
  tabIcon: {
    fontSize: 18,
  },
  tabLabel: {
    color: theme.colors.textTertiary,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  labelActive: {
    color: theme.colors.primaryLight,
    fontWeight: '700',
  },
});
