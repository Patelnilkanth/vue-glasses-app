import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../../constants/theme';
import { GlassesDevice } from '../../types';

interface HeaderProps {
  activeDevice?: GlassesDevice;
  onOpenDevices: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeDevice, onOpenDevices }) => {
  const isConnected = activeDevice?.isConnected ?? false;
  const avgBattery = activeDevice
    ? Math.round((activeDevice.batteryLeft + activeDevice.batteryRight) / 2)
    : 0;

  return (
    <View style={styles.header}>
      {/* Brand & Active Device Selector */}
      <Pressable
        style={({ pressed }) => [styles.deviceSelector, pressed && styles.pressed]}
        onPress={() => {
          try {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          } catch (e) {}
          onOpenDevices();
        }}
      >
        <Text style={styles.brandTitle}>VUE LITE</Text>
        <View style={styles.dropdownRow}>
          <Text style={styles.deviceName} numberOfLines={1}>
            {activeDevice?.name || 'No Device'}
          </Text>
          <Text style={styles.dropdownArrow}>▾</Text>
        </View>
      </Pressable>

      {/* Connection & Battery Pill */}
      <View style={styles.statusPill}>
        <View
          style={[
            styles.dot,
            { backgroundColor: isConnected ? theme.colors.connected : theme.colors.disconnected },
          ]}
        />
        <Text style={styles.batteryText}>
          {isConnected ? `${avgBattery}%` : 'Offline'}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 54, // Safe area top offset
    paddingBottom: 14,
    backgroundColor: '#090A0F',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  deviceSelector: {
    maxWidth: '70%',
  },
  pressed: {
    opacity: 0.8,
  },
  brandTitle: {
    color: theme.colors.primaryLight,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  dropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  deviceName: {
    color: theme.colors.textPrimary,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  dropdownArrow: {
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  batteryText: {
    color: theme.colors.textPrimary,
    fontSize: 12,
    fontWeight: '700',
  },
});
