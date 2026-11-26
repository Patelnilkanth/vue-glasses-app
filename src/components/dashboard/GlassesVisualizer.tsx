import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Svg, { Path, Rect, Circle, Line, Defs, LinearGradient, Stop } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { theme } from '../../constants/theme';
import { GlassesDevice } from '../../types';

interface GlassesVisualizerProps {
  device?: GlassesDevice;
  onPressTemple?: (side: 'left' | 'right') => void;
  activeGestureSide?: 'left' | 'right' | null;
}

export const GlassesVisualizer: React.FC<GlassesVisualizerProps> = ({
  device,
  onPressTemple,
  activeGestureSide,
}) => {
  const isConnected = device?.isConnected ?? false;
  const leftBat = device?.batteryLeft ?? 0;
  const rightBat = device?.batteryRight ?? 0;

  const handleTemplePress = (side: 'left' | 'right') => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (e) {}
    if (onPressTemple) {
      onPressTemple(side);
    }
  };

  return (
    <View style={styles.container}>
      {/* Visual Header */}
      <View style={styles.metaRow}>
        <View style={styles.modelBadge}>
          <Text style={styles.modelText}>{device?.model || 'Vue Lite'}</Text>
          <View
            style={[
              styles.statusDot,
              { backgroundColor: isConnected ? theme.colors.connected : theme.colors.disconnected },
            ]}
          />
        </View>
        <Text style={styles.styleText}>{device?.frameStyle || 'Classic Square'}</Text>
      </View>

      {/* SVG Interactive Glasses Silhouette */}
      <View style={styles.svgContainer}>
        <Svg width="320" height="130" viewBox="0 0 320 130">
          <Defs>
            <LinearGradient id="frameGrad" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor={theme.colors.primary} stopOpacity="0.8" />
              <Stop offset="0.5" stopColor="#818CF8" stopOpacity="0.9" />
              <Stop offset="1" stopColor={theme.colors.primary} stopOpacity="0.8" />
            </LinearGradient>
            <LinearGradient id="lensGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#00D2FF" stopOpacity="0.18" />
              <Stop offset="1" stopColor="#4E75FF" stopOpacity="0.04" />
            </LinearGradient>
          </Defs>

          {/* Left Temple Arm (Touch sensitive area) */}
          <Path
            d="M 20 50 C 20 30, 45 28, 70 28"
            stroke={activeGestureSide === 'left' ? theme.colors.accentCyan : '#475569'}
            strokeWidth={activeGestureSide === 'left' ? "7" : "5"}
            strokeLinecap="round"
            fill="none"
          />
          {/* Left Speaker Micro-port */}
          <Circle cx="35" cy="42" r="2.5" fill="#94A3B8" />

          {/* Left Lens Rim */}
          <Rect
            x="70"
            y="20"
            width="75"
            height="65"
            rx="20"
            fill="url(#lensGrad)"
            stroke={isConnected ? "url(#frameGrad)" : "#334155"}
            strokeWidth="3.5"
          />

          {/* Bridge */}
          <Path
            d="M 145 35 Q 160 27 175 35"
            stroke={isConnected ? "#818CF8" : "#334155"}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Right Lens Rim */}
          <Rect
            x="175"
            y="20"
            width="75"
            height="65"
            rx="20"
            fill="url(#lensGrad)"
            stroke={isConnected ? "url(#frameGrad)" : "#334155"}
            strokeWidth="3.5"
          />

          {/* Right Temple Arm (Touch sensitive area) */}
          <Path
            d="M 250 28 C 275 28, 300 30, 300 50"
            stroke={activeGestureSide === 'right' ? theme.colors.accentCyan : '#475569'}
            strokeWidth={activeGestureSide === 'right' ? "7" : "5"}
            strokeLinecap="round"
            fill="none"
          />
          {/* Right Speaker Micro-port */}
          <Circle cx="285" cy="42" r="2.5" fill="#94A3B8" />

          {/* Nose pads */}
          <Path d="M 142 45 Q 138 58 143 65" stroke="#64748B" strokeWidth="2" strokeLinecap="round" fill="none" />
          <Path d="M 178 45 Q 182 58 177 65" stroke="#64748B" strokeWidth="2" strokeLinecap="round" fill="none" />
        </Svg>

        {/* Interactive Overlay Tap Targets */}
        <Pressable
          style={[styles.touchZone, styles.touchZoneLeft]}
          onPress={() => handleTemplePress('left')}
        >
          <View style={styles.touchPill}>
            <Text style={styles.touchPillText}>Left Temple</Text>
            <Text style={styles.touchBatteryText}>{leftBat}%</Text>
          </View>
        </Pressable>

        <Pressable
          style={[styles.touchZone, styles.touchZoneRight]}
          onPress={() => handleTemplePress('right')}
        >
          <View style={styles.touchPill}>
            <Text style={styles.touchPillText}>Right Temple</Text>
            <Text style={styles.touchBatteryText}>{rightBat}%</Text>
          </View>
        </Pressable>
      </View>

      <Text style={styles.hintText}>
        Tap left or right temple arm to test touch controls & haptics
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 10,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 8,
    marginBottom: 6,
    alignItems: 'center',
  },
  modelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: theme.radius.full,
  },
  modelText: {
    color: theme.colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  styleText: {
    color: theme.colors.textTertiary,
    fontSize: 12,
    fontWeight: '500',
  },
  svgContainer: {
    position: 'relative',
    width: 320,
    height: 115,
    alignItems: 'center',
    justifyContent: 'center',
  },
  touchZone: {
    position: 'absolute',
    top: 65,
    padding: 6,
  },
  touchZoneLeft: {
    left: 8,
  },
  touchZoneRight: {
    right: 8,
  },
  touchPill: {
    backgroundColor: 'rgba(30, 41, 59, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: theme.radius.md,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignItems: 'center',
  },
  touchPillText: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  touchBatteryText: {
    color: theme.colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 1,
  },
  hintText: {
    color: theme.colors.textTertiary,
    fontSize: 11,
    marginTop: 12,
    textAlign: 'center',
  },
});
