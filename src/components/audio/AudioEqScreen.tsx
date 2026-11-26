import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Switch } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { theme } from '../../constants/theme';
import { useGlassesStore } from '../../store/useGlassesStore';
import { AudioSettings } from '../../types';

export const AudioEqScreen: React.FC = () => {
  const { audioSettings, setAudioSettings } = useGlassesStore();

  const presets: { id: AudioSettings['preset']; title: string; desc: string; icon: string }[] = [
    {
      id: 'balanced',
      title: 'Balanced',
      desc: 'Natural acoustics for all genres',
      icon: '⚖️',
    },
    {
      id: 'vocals',
      title: 'Vocal Clarity',
      desc: 'Optimized for phone calls and meetings',
      icon: '🗣️',
    },
    {
      id: 'bass',
      title: 'Bass Boost',
      desc: 'Deep low-end compensation for open-ear frames',
      icon: '🔊',
    },
    {
      id: 'podcast',
      title: 'Podcast & Audiobooks',
      desc: 'Crisp dialogue with reduced background noise',
      icon: '🎙️',
    },
    {
      id: 'immersive',
      title: '3D Immersive',
      desc: 'Spatial binaural widening for movies & video',
      icon: '🌌',
    },
  ];

  const handleSelectPreset = (preset: AudioSettings['preset']) => {
    try {
      Haptics.selectionAsync();
    } catch (e) {}
    setAudioSettings({ preset });
  };

  const handleVolumeChange = (delta: number) => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (e) {}
    const newVol = Math.max(0, Math.min(100, audioSettings.volume + delta));
    setAudioSettings({ volume: newVol });
  };

  // Preset frequency curve visualizations
  const getCurvePath = () => {
    switch (audioSettings.preset) {
      case 'bass':
        return 'M 10 30 Q 80 50, 160 70 T 310 75';
      case 'vocals':
        return 'M 10 75 Q 80 70, 160 30 T 310 60';
      case 'immersive':
        return 'M 10 45 Q 80 65, 160 40 T 310 35';
      case 'podcast':
        return 'M 10 80 Q 80 55, 160 35 T 310 80';
      default:
        return 'M 10 50 Q 80 50, 160 50 T 310 50';
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.titleArea}>
        <Text style={styles.pageTitle}>Sound & Acoustics</Text>
        <Text style={styles.pageSubtitle}>
          Dual directional open-ear speaker calibration
        </Text>
      </View>

      {/* Volume Stepper Card */}
      <View style={styles.volumeCard}>
        <View style={styles.volumeHeader}>
          <Text style={styles.cardTitle}>Listening Volume</Text>
          <Text style={styles.volumeNumber}>{audioSettings.volume}%</Text>
        </View>

        {/* Volume Progress Bar */}
        <View style={styles.volTrack}>
          <View style={[styles.volFill, { width: `${audioSettings.volume}%` }]} />
        </View>

        <View style={styles.volButtonsRow}>
          <Pressable
            style={({ pressed }) => [styles.volBtn, pressed && styles.pressed]}
            onPress={() => handleVolumeChange(-10)}
          >
            <Text style={styles.volBtnText}>- 10%</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.volBtn, pressed && styles.pressed]}
            onPress={() => handleVolumeChange(10)}
          >
            <Text style={styles.volBtnText}>+ 10%</Text>
          </Pressable>
        </View>
      </View>

      {/* EQ Frequency Visualizer */}
      <View style={styles.eqVisualCard}>
        <View style={styles.eqVisualHeader}>
          <Text style={styles.cardTitle}>Frequency Profile</Text>
          <Text style={styles.presetTag}>{audioSettings.preset.toUpperCase()}</Text>
        </View>

        <View style={styles.svgWrapper}>
          <Svg width="320" height="90" viewBox="0 0 320 90">
            {/* Grid Lines */}
            <Rect x="0" y="25" width="320" height="1" fill="rgba(255,255,255,0.06)" />
            <Rect x="0" y="50" width="320" height="1" fill="rgba(255,255,255,0.06)" />
            <Rect x="0" y="75" width="320" height="1" fill="rgba(255,255,255,0.06)" />
            {/* Dynamic Curve */}
            <Path
              d={getCurvePath()}
              stroke={theme.colors.accentCyan}
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
          </Svg>
          <View style={styles.bandsRow}>
            <Text style={styles.bandLabel}>BASS</Text>
            <Text style={styles.bandLabel}>MIDS</Text>
            <Text style={styles.bandLabel}>TREBLE</Text>
            <Text style={styles.bandLabel}>AIR</Text>
          </View>
        </View>
      </View>

      {/* Preset List */}
      <Text style={styles.sectionHeader}>Acoustic Presets</Text>
      <View style={styles.presetList}>
        {presets.map((p) => {
          const isSelected = audioSettings.preset === p.id;
          return (
            <Pressable
              key={p.id}
              style={[styles.presetRow, isSelected && styles.presetRowSelected]}
              onPress={() => handleSelectPreset(p.id)}
            >
              <View style={styles.presetIcon}>
                <Text style={{ fontSize: 20 }}>{p.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.presetTitle, isSelected && { color: theme.colors.accentCyan }]}>
                  {p.title}
                </Text>
                <Text style={styles.presetDesc}>{p.desc}</Text>
              </View>
              {isSelected && (
                <View style={styles.radioActive}>
                  <View style={styles.radioInner} />
                </View>
              )}
            </Pressable>
          );
        })}
      </View>

      {/* Hardware Toggles */}
      <Text style={styles.sectionHeader}>Audio Features</Text>
      <View style={styles.togglesCard}>
        <View style={styles.toggleRow}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={styles.toggleTitle}>3D Spatial Binaural Audio</Text>
            <Text style={styles.toggleDesc}>Widened soundstage for open-ear glasses</Text>
          </View>
          <Switch
            value={audioSettings.spatialAudio}
            onValueChange={(val) => {
              try {
                Haptics.selectionAsync();
              } catch (e) {}
              setAudioSettings({ spatialAudio: val });
            }}
            trackColor={{ false: '#334155', true: theme.colors.primary }}
          />
        </View>

        <View style={styles.toggleRowDivider} />

        <View style={styles.toggleRow}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={styles.toggleTitle}>Auto-Pause on Frame Removal</Text>
            <Text style={styles.toggleDesc}>
              Optical proximity sensor detects when glasses are taken off
            </Text>
          </View>
          <Switch
            value={audioSettings.earDetection}
            onValueChange={(val) => {
              try {
                Haptics.selectionAsync();
              } catch (e) {}
              setAudioSettings({ earDetection: val });
            }}
            trackColor={{ false: '#334155', true: theme.colors.primary }}
          />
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
  volumeCard: {
    backgroundColor: 'rgba(26, 31, 46, 0.7)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: 16,
    marginBottom: 14,
  },
  volumeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    color: theme.colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  volumeNumber: {
    color: theme.colors.accentCyan,
    fontSize: 18,
    fontWeight: '800',
  },
  volTrack: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 14,
  },
  volFill: {
    height: '100%',
    backgroundColor: theme.colors.accentCyan,
    borderRadius: 4,
  },
  volButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  volBtn: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    paddingVertical: 8,
    borderRadius: theme.radius.sm,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  volBtnText: {
    color: theme.colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
  eqVisualCard: {
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(0, 210, 255, 0.25)',
    padding: 16,
    marginBottom: 18,
  },
  eqVisualHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  presetTag: {
    color: theme.colors.accentCyan,
    fontSize: 11,
    fontWeight: '700',
  },
  svgWrapper: {
    alignItems: 'center',
  },
  bandsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 6,
    paddingHorizontal: 12,
  },
  bandLabel: {
    color: theme.colors.textTertiary,
    fontSize: 10,
    fontWeight: '700',
  },
  sectionHeader: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  presetList: {
    backgroundColor: 'rgba(26, 31, 46, 0.7)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    marginBottom: 18,
  },
  presetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  presetRowSelected: {
    backgroundColor: 'rgba(0, 210, 255, 0.08)',
  },
  presetIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  presetTitle: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  presetDesc: {
    color: theme.colors.textTertiary,
    fontSize: 11,
    marginTop: 2,
  },
  radioActive: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: theme.colors.accentCyan,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.accentCyan,
  },
  togglesCard: {
    backgroundColor: 'rgba(26, 31, 46, 0.7)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: 16,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toggleRowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginVertical: 14,
  },
  toggleTitle: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  toggleDesc: {
    color: theme.colors.textTertiary,
    fontSize: 11,
    marginTop: 2,
  },
});
