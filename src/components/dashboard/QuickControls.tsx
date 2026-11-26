import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../../constants/theme';
import { useGlassesStore } from '../../store/useGlassesStore';

interface QuickControlsProps {
  onOpenFindGlasses: () => void;
  onOpenAudioSettings: () => void;
}

export const QuickControls: React.FC<QuickControlsProps> = ({
  onOpenFindGlasses,
  onOpenAudioSettings,
}) => {
  const { audioSettings, setAudioSettings, simulateGesture } = useGlassesStore();

  const handleToggleSpatial = () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (e) {}
    setAudioSettings({ spatialAudio: !audioSettings.spatialAudio });
  };

  const handleToggleNoiseIsolation = () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (e) {}
    setAudioSettings({ noiseIsolation: !audioSettings.noiseIsolation });
  };

  const handleVoiceAssistant = () => {
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (e) {}
    simulateGesture('right', 'long_press');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Quick Controls</Text>

      <View style={styles.grid}>
        {/* Find Glasses Button */}
        <Pressable
          style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
          onPress={onOpenFindGlasses}
        >
          <View style={[styles.iconCircle, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
            <Text style={styles.iconEmoji}>📍</Text>
          </View>
          <Text style={styles.tileTitle}>Find Glasses</Text>
          <Text style={styles.tileDesc}>Radar & Chirp</Text>
        </Pressable>

        {/* Spatial Audio Toggle */}
        <Pressable
          style={({ pressed }) => [
            styles.tile,
            audioSettings.spatialAudio && styles.activeTile,
            pressed && styles.pressed,
          ]}
          onPress={handleToggleSpatial}
        >
          <View
            style={[
              styles.iconCircle,
              {
                backgroundColor: audioSettings.spatialAudio
                  ? 'rgba(78, 117, 255, 0.3)'
                  : 'rgba(255, 255, 255, 0.08)',
              },
            ]}
          >
            <Text style={styles.iconEmoji}>🎧</Text>
          </View>
          <Text style={styles.tileTitle}>3D Audio</Text>
          <Text style={styles.tileDesc}>
            {audioSettings.spatialAudio ? 'Spatial On' : 'Stereo Off'}
          </Text>
        </Pressable>

        {/* Voice Assistant / AI */}
        <Pressable
          style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
          onPress={handleVoiceAssistant}
        >
          <View style={[styles.iconCircle, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
            <Text style={styles.iconEmoji}>🎙️</Text>
          </View>
          <Text style={styles.tileTitle}>Voice AI</Text>
          <Text style={styles.tileDesc}>Tap to Wake</Text>
        </Pressable>

        {/* EQ & Sound Tuner */}
        <Pressable
          style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
          onPress={onOpenAudioSettings}
        >
          <View style={[styles.iconCircle, { backgroundColor: 'rgba(0, 210, 255, 0.15)' }]}>
            <Text style={styles.iconEmoji}>🎚️</Text>
          </View>
          <Text style={styles.tileTitle}>Sound EQ</Text>
          <Text style={styles.tileDesc}>{audioSettings.preset.toUpperCase()}</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 14,
  },
  sectionTitle: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.3,
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  tile: {
    width: '48%',
    backgroundColor: 'rgba(26, 31, 46, 0.7)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: 14,
  },
  activeTile: {
    borderColor: 'rgba(78, 117, 255, 0.4)',
    backgroundColor: 'rgba(30, 41, 75, 0.8)',
  },
  pressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.88,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconEmoji: {
    fontSize: 18,
  },
  tileTitle: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  tileDesc: {
    color: theme.colors.textTertiary,
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
  },
});
