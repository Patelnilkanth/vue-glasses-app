import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { theme } from '../../constants/theme';
import { GlassCard } from '../common/GlassCard';

interface BatteryWidgetProps {
  batteryLeft: number;
  batteryRight: number;
  isCharging: boolean;
  isConnected: boolean;
}

export const BatteryWidget: React.FC<BatteryWidgetProps> = ({
  batteryLeft,
  batteryRight,
  isCharging,
  isConnected,
}) => {
  const avgBattery = Math.round((batteryLeft + batteryRight) / 2);
  const estListeningHours = (avgBattery * 0.05).toFixed(1); // approx 5 hrs on 100%
  const estStandbyDays = (avgBattery * 0.04).toFixed(0);

  const getBatteryColor = (level: number) => {
    if (level <= 20) return theme.colors.accentRed;
    if (level <= 40) return theme.colors.accentYellow;
    return theme.colors.accentGreen;
  };

  const renderGauge = (level: number, label: string) => {
    const size = 68;
    const strokeWidth = 6;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (level / 100) * circumference;
    const color = getBatteryColor(level);

    return (
      <View style={styles.gaugeColumn}>
        <View style={styles.gaugeWrapper}>
          <Svg width={size} height={size}>
            {/* Background Track */}
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
            {/* Filled Arc */}
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
          </Svg>
          <View style={styles.gaugeInside}>
            <Text style={styles.gaugeValue}>{level}%</Text>
          </View>
        </View>
        <Text style={styles.gaugeLabel}>{label}</Text>
      </View>
    );
  };

  return (
    <GlassCard variant="highlight">
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Battery Telemetry</Text>
          <Text style={styles.subtitle}>
            {isCharging
              ? '⚡ Charging on Magnetic Dock'
              : isConnected
              ? 'Connected via Bluetooth LE'
              : 'Disconnected'}
          </Text>
        </View>
        <View style={[styles.statusChip, isCharging && styles.chargingChip]}>
          <Text style={[styles.statusChipText, isCharging && styles.chargingText]}>
            {isCharging ? 'CHARGING' : `${avgBattery}% AVG`}
          </Text>
        </View>
      </View>

      <View style={styles.gaugesRow}>
        {renderGauge(batteryLeft, 'Left Temple')}
        
        <View style={styles.divider} />
        
        {renderGauge(batteryRight, 'Right Temple')}
      </View>

      {/* Battery Insights */}
      <View style={styles.insightsRow}>
        <View style={styles.insightBox}>
          <Text style={styles.insightLabel}>Listening Time</Text>
          <Text style={styles.insightValue}>~{estListeningHours} hrs</Text>
        </View>
        <View style={styles.insightBox}>
          <Text style={styles.insightLabel}>Standby</Text>
          <Text style={styles.insightValue}>~{estStandbyDays} days</Text>
        </View>
        <View style={styles.insightBox}>
          <Text style={styles.insightLabel}>Cell Health</Text>
          <Text style={[styles.insightValue, { color: theme.colors.accentGreen }]}>98% (Good)</Text>
        </View>
      </View>
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  statusChip: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: theme.radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  chargingChip: {
    backgroundColor: 'rgba(16, 185, 129, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)',
  },
  statusChipText: {
    color: theme.colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
  },
  chargingText: {
    color: theme.colors.accentGreen,
  },
  gaugesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
  },
  gaugeColumn: {
    alignItems: 'center',
  },
  gaugeWrapper: {
    position: 'relative',
    width: 68,
    height: 68,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gaugeInside: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gaugeValue: {
    color: theme.colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  gaugeLabel: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 6,
  },
  divider: {
    width: 1,
    height: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  insightsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderRadius: theme.radius.md,
    padding: 12,
    marginTop: 14,
  },
  insightBox: {
    alignItems: 'center',
  },
  insightLabel: {
    color: theme.colors.textTertiary,
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  insightValue: {
    color: theme.colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
});
