import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { theme } from '../../constants/theme';
import { useGlassesStore } from '../../store/useGlassesStore';
import { bleGlassesService } from '../../services/bleGlassesService';

export const FindGlassesScreen: React.FC = () => {
  const { devices, activeDeviceId } = useGlassesStore();
  const activeDevice = devices.find((d) => d.id === activeDeviceId) || devices[0];
  const [isPlayingChirp, setIsPlayingChirp] = useState(false);
  const [chirpTarget, setChirpTarget] = useState<'both' | 'left' | 'right'>('both');

  const rssi = activeDevice?.rssi ?? -70;

  // Compute signal distance estimate
  const getProximityText = (val: number) => {
    if (val >= -55) return { status: 'Within 1 meter (Very Close)', color: theme.colors.accentGreen };
    if (val >= -75) return { status: 'In Same Room (~2–4 meters)', color: theme.colors.accentYellow };
    return { status: 'Weak Signal / Further Away', color: theme.colors.accentRed };
  };

  const proximity = getProximityText(rssi);

  const handlePlaySound = async (side: 'both' | 'left' | 'right') => {
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (e) {}
    setChirpTarget(side);
    setIsPlayingChirp(true);
    await bleGlassesService.playFindAlert(side);
    setTimeout(() => {
      setIsPlayingChirp(false);
    }, 4000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.titleArea}>
        <Text style={styles.pageTitle}>Find My Glasses</Text>
        <Text style={styles.pageSubtitle}>
          Locate your Vue Lite frame via Bluetooth LE proximity & speaker chime
        </Text>
      </View>

      {/* Radar Visualizer */}
      <View style={styles.radarCard}>
        <View style={styles.radarHeader}>
          <Text style={styles.deviceName}>{activeDevice?.name}</Text>
          <View style={styles.rssiBadge}>
            <Text style={styles.rssiText}>{rssi} dBm</Text>
          </View>
        </View>

        <View style={styles.radarWrapper}>
          <Svg width="220" height="220" viewBox="0 0 220 220">
            {/* Outer Ring */}
            <Circle
              cx="110"
              cy="110"
              r="95"
              stroke="rgba(78, 117, 255, 0.15)"
              strokeWidth="2"
              fill="rgba(78, 117, 255, 0.03)"
            />
            {/* Mid Ring */}
            <Circle
              cx="110"
              cy="110"
              r="65"
              stroke="rgba(78, 117, 255, 0.25)"
              strokeWidth="2"
              fill="rgba(78, 117, 255, 0.05)"
            />
            {/* Inner Ring */}
            <Circle
              cx="110"
              cy="110"
              r="35"
              stroke="rgba(0, 210, 255, 0.4)"
              strokeWidth="2"
              fill="rgba(0, 210, 255, 0.08)"
            />
            {/* Center Glasses Dot */}
            <Circle cx="110" cy="110" r="10" fill={theme.colors.accentCyan} />
          </Svg>

          <View style={styles.radarCenterIcon}>
            <Text style={{ fontSize: 28 }}>👓</Text>
          </View>
        </View>

        <View style={styles.proximityStatus}>
          <View style={[styles.statusDot, { backgroundColor: proximity.color }]} />
          <Text style={[styles.proximityText, { color: proximity.color }]}>
            {proximity.status}
          </Text>
        </View>
      </View>

      {/* Trigger Chirp Alert Section */}
      <Text style={styles.sectionHeader}>Trigger Acoustic Chirp</Text>
      <View style={styles.chirpCard}>
        <Text style={styles.chirpDesc}>
          Plays a loud 3kHz high-frequency locator tone through the temple arm speakers
        </Text>

        <View style={styles.chirpButtonsRow}>
          <Pressable
            style={[styles.chirpBtn, isPlayingChirp && chirpTarget === 'left' && styles.chirpBtnPlaying]}
            onPress={() => handlePlaySound('left')}
          >
            <Text style={styles.chirpBtnText}>🔊 Left Temple</Text>
          </Pressable>

          <Pressable
            style={[styles.chirpBtn, styles.chirpBtnPrimary, isPlayingChirp && chirpTarget === 'both' && styles.chirpBtnPlaying]}
            onPress={() => handlePlaySound('both')}
          >
            <Text style={[styles.chirpBtnText, styles.chirpBtnTextPrimary]}>
              {isPlayingChirp ? '🔔 CHIRPING...' : '🔔 Chirp Both'}
            </Text>
          </Pressable>

          <Pressable
            style={[styles.chirpBtn, isPlayingChirp && chirpTarget === 'right' && styles.chirpBtnPlaying]}
            onPress={() => handlePlaySound('right')}
          >
            <Text style={styles.chirpBtnText}>🔊 Right Temple</Text>
          </Pressable>
        </View>
      </View>

      {/* Last Known Location */}
      <Text style={styles.sectionHeader}>Last Seen Location</Text>
      <View style={styles.locationCard}>
        <View style={styles.locationRow}>
          <View style={styles.locationIcon}>
            <Text style={{ fontSize: 22 }}>📍</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.locationAddress}>
              {activeDevice?.lastKnownLocation?.address || 'Current Paired Location'}
            </Text>
            <Text style={styles.locationTime}>
              Recorded: {activeDevice?.lastKnownLocation?.timestamp || 'Just now'}
            </Text>
          </View>
        </View>

        <Pressable
          style={styles.mapsBtn}
          onPress={() => {
            try {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            } catch (e) {}
          }}
        >
          <Text style={styles.mapsBtnText}>Open in Maps ➔</Text>
        </Pressable>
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
    paddingBottom: 90,
  },
  titleArea: {
    marginBottom: 16,
  },
  pageTitle: {
    color: theme.colors.textPrimary,
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  pageSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: 13,
    marginTop: 4,
  },
  radarCard: {
    backgroundColor: 'rgba(26, 31, 46, 0.7)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: 16,
    alignItems: 'center',
    marginBottom: 18,
  },
  radarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  deviceName: {
    color: theme.colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  rssiBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: theme.radius.full,
  },
  rssiText: {
    color: theme.colors.accentCyan,
    fontSize: 11,
    fontWeight: '700',
  },
  radarWrapper: {
    position: 'relative',
    width: 220,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radarCenterIcon: {
    position: 'absolute',
  },
  proximityStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  proximityText: {
    fontSize: 13,
    fontWeight: '700',
  },
  sectionHeader: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  chirpCard: {
    backgroundColor: 'rgba(26, 31, 46, 0.7)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: 16,
    marginBottom: 18,
  },
  chirpDesc: {
    color: theme.colors.textTertiary,
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 14,
  },
  chirpButtonsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chirpBtn: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    paddingVertical: 12,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chirpBtnPrimary: {
    backgroundColor: theme.colors.primary,
  },
  chirpBtnPlaying: {
    backgroundColor: theme.colors.accentRed,
  },
  chirpBtnText: {
    color: theme.colors.textPrimary,
    fontSize: 12,
    fontWeight: '700',
  },
  chirpBtnTextPrimary: {
    color: '#FFF',
  },
  locationCard: {
    backgroundColor: 'rgba(26, 31, 46, 0.7)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: 16,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  locationIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationAddress: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  locationTime: {
    color: theme.colors.textTertiary,
    fontSize: 11,
    marginTop: 2,
  },
  mapsBtn: {
    marginTop: 14,
    paddingVertical: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: theme.radius.sm,
    alignItems: 'center',
  },
  mapsBtnText: {
    color: theme.colors.primaryLight,
    fontSize: 13,
    fontWeight: '600',
  },
});
