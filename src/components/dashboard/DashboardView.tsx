import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Text, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../../constants/theme';
import { useGlassesStore } from '../../store/useGlassesStore';
import { GlassesVisualizer } from './GlassesVisualizer';
import { BatteryWidget } from './BatteryWidget';
import { QuickControls } from './QuickControls';

interface DashboardViewProps {
  onOpenFindGlasses: () => void;
  onOpenAudioSettings: () => void;
  onOpenDevices: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onOpenFindGlasses,
  onOpenAudioSettings,
  onOpenDevices,
}) => {
  const { devices, activeDeviceId, simulateGesture, lastGestureEvent } = useGlassesStore();
  const activeDevice = devices.find((d) => d.id === activeDeviceId) || devices[0];
  const [activeSideGlow, setActiveSideGlow] = useState<'left' | 'right' | null>(null);

  const handleTemplePress = (side: 'left' | 'right') => {
    setActiveSideGlow(side);
    simulateGesture(side, 'tap_single');
    setTimeout(() => {
      setActiveSideGlow(null);
    }, 1200);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Visualizer of Glasses with Interactive Temples */}
      <GlassesVisualizer
        device={activeDevice}
        onPressTemple={handleTemplePress}
        activeGestureSide={activeSideGlow}
      />

      {/* Battery Check & Telemetry Widget */}
      <BatteryWidget
        batteryLeft={activeDevice?.batteryLeft ?? 0}
        batteryRight={activeDevice?.batteryRight ?? 0}
        isCharging={activeDevice?.isCharging ?? false}
        isConnected={activeDevice?.isConnected ?? false}
      />

      {/* Quick Action Controls */}
      <QuickControls
        onOpenFindGlasses={onOpenFindGlasses}
        onOpenAudioSettings={onOpenAudioSettings}
      />

      {/* Device Connection Status Card */}
      <View style={styles.connectionCard}>
        <View style={styles.connHeader}>
          <Text style={styles.connTitle}>Bluetooth LE Multipoint</Text>
          <Pressable
            style={styles.manageBtn}
            onPress={() => {
              try {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              } catch (e) {}
              onOpenDevices();
            }}
          >
            <Text style={styles.manageBtnText}>Manage Devices ➔</Text>
          </Pressable>
        </View>

        <Text style={styles.connDesc}>
          Paired with {devices.length} frames • Dual connection active (Phone + Laptop)
        </Text>

        <View style={styles.chipRow}>
          <View style={styles.activeChip}>
            <Text style={styles.chipDot}>●</Text>
            <Text style={styles.chipText}>{activeDevice?.name}</Text>
          </View>
          <View style={styles.secondaryChip}>
            <Text style={styles.secondaryChipText}>MacBook Pro (Audio Out)</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 95,
  },
  connectionCard: {
    backgroundColor: 'rgba(26, 31, 46, 0.7)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: 16,
    marginTop: 6,
  },
  connHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  connTitle: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  manageBtn: {
    paddingVertical: 2,
    paddingHorizontal: 6,
  },
  manageBtnText: {
    color: theme.colors.primaryLight,
    fontSize: 12,
    fontWeight: '600',
  },
  connDesc: {
    color: theme.colors.textTertiary,
    fontSize: 12,
    marginBottom: 12,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  activeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.35)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radius.full,
  },
  chipDot: {
    color: theme.colors.accentGreen,
    fontSize: 8,
  },
  chipText: {
    color: theme.colors.accentGreen,
    fontSize: 11,
    fontWeight: '700',
  },
  secondaryChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radius.full,
  },
  secondaryChipText: {
    color: theme.colors.textSecondary,
    fontSize: 11,
    fontWeight: '500',
  },
});
