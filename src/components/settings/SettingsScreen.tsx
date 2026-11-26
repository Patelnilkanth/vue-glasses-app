import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../../constants/theme';
import { useGlassesStore } from '../../store/useGlassesStore';

export const SettingsScreen: React.FC = () => {
  const { postureSettings, setPostureSettings, devices, activeDeviceId } = useGlassesStore();
  const activeDevice = devices.find((d) => d.id === activeDeviceId) || devices[0];

  const handleSensitivitySelect = (sens: 'low' | 'medium' | 'high') => {
    try {
      Haptics.selectionAsync();
    } catch (e) {}
    setPostureSettings({ sensitivity: sens });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.titleArea}>
        <Text style={styles.pageTitle}>Preferences & Health</Text>
        <Text style={styles.pageSubtitle}>
          Sensors, posture calibration, and firmware diagnostics
        </Text>
      </View>

      {/* Posture Monitor Card */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Posture Monitoring</Text>
            <Text style={styles.cardSubtitle}>
              IMU motion sensor detects slouching & forward neck tilt
            </Text>
          </View>
          <Switch
            value={postureSettings.enabled}
            onValueChange={(val) => {
              try {
                Haptics.selectionAsync();
              } catch (e) {}
              setPostureSettings({ enabled: val });
            }}
            trackColor={{ false: '#334155', true: theme.colors.primary }}
          />
        </View>

        {postureSettings.enabled && (
          <View style={styles.postureOptions}>
            <Text style={styles.sublabel}>Tilt Detection Sensitivity</Text>
            <View style={styles.sensitivityRow}>
              {(['low', 'medium', 'high'] as const).map((s) => (
                <Pressable
                  key={s}
                  style={[
                    styles.sensBtn,
                    postureSettings.sensitivity === s && styles.sensBtnActive,
                  ]}
                  onPress={() => handleSensitivitySelect(s)}
                >
                  <Text
                    style={[
                      styles.sensBtnText,
                      postureSettings.sensitivity === s && styles.sensBtnTextActive,
                    ]}
                  >
                    {s.toUpperCase()}
                  </Text>
                </Pressable>
              ))}
            </View>
            <Text style={styles.hintText}>
              Gentle audio chime notifies you when slouching for over{' '}
              {postureSettings.alertDelaySeconds} seconds.
            </Text>
          </View>
        )}
      </View>

      {/* Device Hardware Info */}
      <Text style={styles.sectionHeader}>Hardware & Firmware</Text>
      <View style={styles.card}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Paired Model</Text>
          <Text style={styles.infoValue}>{activeDevice?.model || 'Vue Lite 2'}</Text>
        </View>
        <View style={styles.infoDivider} />
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Firmware Version</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={styles.infoValue}>{activeDevice?.firmwareVersion || 'v2.4.1'}</Text>
            <View style={styles.latestBadge}>
              <Text style={styles.latestBadgeText}>UP TO DATE</Text>
            </View>
          </View>
        </View>
        <View style={styles.infoDivider} />
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Bluetooth LE UUID</Text>
          <Text style={[styles.infoValue, { fontSize: 11, color: theme.colors.textTertiary }]}>
            0000FE2C-0000-1000-8000
          </Text>
        </View>
      </View>

      {/* Diagnostics & Calibrations */}
      <Text style={styles.sectionHeader}>Maintenance & Reset</Text>
      <View style={styles.card}>
        <Pressable
          style={styles.actionBtn}
          onPress={() => {
            try {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            } catch (e) {}
          }}
        >
          <Text style={styles.actionBtnText}>Calibrate Touch Sensors</Text>
        </Pressable>
        <View style={styles.infoDivider} />
        <Pressable
          style={styles.actionBtn}
          onPress={() => {
            try {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
            } catch (e) {}
          }}
        >
          <Text style={[styles.actionBtnText, { color: theme.colors.accentRed }]}>
            Reset Factory Calibration
          </Text>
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
  card: {
    backgroundColor: 'rgba(26, 31, 46, 0.7)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: 16,
    marginBottom: 18,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    color: theme.colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  cardSubtitle: {
    color: theme.colors.textTertiary,
    fontSize: 11,
    marginTop: 2,
    paddingRight: 8,
  },
  postureOptions: {
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.06)',
  },
  sublabel: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  sensitivityRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: theme.radius.md,
    padding: 3,
    marginBottom: 8,
  },
  sensBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: theme.radius.sm,
  },
  sensBtnActive: {
    backgroundColor: theme.colors.primary,
  },
  sensBtnText: {
    color: theme.colors.textTertiary,
    fontSize: 11,
    fontWeight: '700',
  },
  sensBtnTextActive: {
    color: '#FFF',
  },
  hintText: {
    color: theme.colors.textTertiary,
    fontSize: 11,
    marginTop: 4,
  },
  sectionHeader: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoLabel: {
    color: theme.colors.textSecondary,
    fontSize: 13,
  },
  infoValue: {
    color: theme.colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
  latestBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  latestBadgeText: {
    color: theme.colors.accentGreen,
    fontSize: 9,
    fontWeight: '800',
  },
  infoDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginVertical: 4,
  },
  actionBtn: {
    paddingVertical: 10,
  },
  actionBtnText: {
    color: theme.colors.primaryLight,
    fontSize: 14,
    fontWeight: '600',
  },
});
