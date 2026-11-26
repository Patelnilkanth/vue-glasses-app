import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
  TextInput,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../../constants/theme';
import { useGlassesStore } from '../../store/useGlassesStore';
import { GlassesDevice } from '../../types';

interface DeviceManagerModalProps {
  visible: boolean;
  onClose: () => void;
}

export const DeviceManagerModal: React.FC<DeviceManagerModalProps> = ({
  visible,
  onClose,
}) => {
  const {
    devices,
    activeDeviceId,
    setActiveDevice,
    toggleDeviceConnection,
    pairDevice,
    unpairDevice,
  } = useGlassesStore();

  const [isAdding, setIsAdding] = useState(false);
  const [newDeviceName, setNewDeviceName] = useState('');
  const [selectedModel, setSelectedModel] = useState<'Vue Lite 1' | 'Vue Lite 2'>('Vue Lite 2');
  const [selectedStyle, setSelectedStyle] = useState('Classic Square');

  const handleSelectDevice = (device: GlassesDevice) => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (e) {}
    setActiveDevice(device.id);
  };

  const handleToggleConnection = (e: any, deviceId: string) => {
    e.stopPropagation();
    try {
      Haptics.selectionAsync();
    } catch (e) {}
    toggleDeviceConnection(deviceId);
  };

  const handleAddDevice = () => {
    if (!newDeviceName.trim()) return;
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (e) {}
    pairDevice(newDeviceName.trim(), selectedModel, selectedStyle);
    setNewDeviceName('');
    setIsAdding(false);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          {/* Handle bar */}
          <View style={styles.handleBar} />

          {/* Modal Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.modalTitle}>My Glasses</Text>
              <Text style={styles.modalSubtitle}>Multi-Device Management</Text>
            </View>
            <Pressable
              style={styles.closeBtn}
              onPress={() => {
                try {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                } catch (e) {}
                onClose();
              }}
            >
              <Text style={styles.closeBtnText}>Done</Text>
            </Pressable>
          </View>

          <ScrollView style={styles.scrollList} showsVerticalScrollIndicator={false}>
            {devices.map((device) => {
              const isActive = device.id === activeDeviceId;
              return (
                <Pressable
                  key={device.id}
                  style={[styles.deviceCard, isActive && styles.activeDeviceCard]}
                  onPress={() => handleSelectDevice(device)}
                >
                  <View style={styles.deviceRow}>
                    <View style={styles.deviceIconWrapper}>
                      <Text style={styles.deviceIcon}>👓</Text>
                    </View>

                    <View style={styles.deviceInfo}>
                      <View style={styles.titleRow}>
                        <Text style={styles.deviceName}>{device.name}</Text>
                        {isActive && (
                          <View style={styles.activeBadge}>
                            <Text style={styles.activeBadgeText}>ACTIVE</Text>
                          </View>
                        )}
                      </View>

                      <Text style={styles.deviceMeta}>
                        {device.model} • {device.frameStyle}
                      </Text>

                      <View style={styles.telemetryRow}>
                        <Text style={styles.telemetryText}>
                          🔋 L: {device.batteryLeft}%  R: {device.batteryRight}%
                        </Text>
                        <Text style={styles.telemetryText}>
                          📶 {device.rssi} dBm
                        </Text>
                      </View>
                    </View>
                  </View>

                  {/* Action buttons */}
                  <View style={styles.cardActions}>
                    <Pressable
                      style={[
                        styles.connBtn,
                        device.isConnected ? styles.connBtnDisconnect : styles.connBtnConnect,
                      ]}
                      onPress={(e) => handleToggleConnection(e, device.id)}
                    >
                      <Text
                        style={[
                          styles.connBtnText,
                          device.isConnected && styles.connBtnTextDisconnect,
                        ]}
                      >
                        {device.isConnected ? 'Disconnect' : 'Connect'}
                      </Text>
                    </Pressable>

                    <Pressable
                      style={styles.unpairBtn}
                      onPress={() => {
                        try {
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                        } catch (e) {}
                        unpairDevice(device.id);
                      }}
                    >
                      <Text style={styles.unpairBtnText}>Unpair</Text>
                    </Pressable>
                  </View>
                </Pressable>
              );
            })}

            {/* Pair New Device Form or Button */}
            {isAdding ? (
              <View style={styles.addForm}>
                <Text style={styles.formTitle}>Pair New Vue Lite Frame</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Glasses Nickname (e.g. Reading Glasses)"
                  placeholderTextColor={theme.colors.textMuted}
                  value={newDeviceName}
                  onChangeText={setNewDeviceName}
                />

                <View style={styles.formRow}>
                  <Text style={styles.formLabel}>Model:</Text>
                  <View style={styles.pillGroup}>
                    {(['Vue Lite 2', 'Vue Lite 1'] as const).map((m) => (
                      <Pressable
                        key={m}
                        style={[styles.modelPill, selectedModel === m && styles.selectedPill]}
                        onPress={() => setSelectedModel(m)}
                      >
                        <Text
                          style={[
                            styles.modelPillText,
                            selectedModel === m && styles.selectedPillText,
                          ]}
                        >
                          {m}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>

                <View style={styles.formActions}>
                  <Pressable
                    style={styles.cancelBtn}
                    onPress={() => setIsAdding(false)}
                  >
                    <Text style={styles.cancelBtnText}>Cancel</Text>
                  </Pressable>
                  <Pressable
                    style={styles.pairConfirmBtn}
                    onPress={handleAddDevice}
                  >
                    <Text style={styles.pairConfirmBtnText}>Pair Frame</Text>
                  </Pressable>
                </View>
              </View>
            ) : (
              <Pressable
                style={styles.addDeviceBtn}
                onPress={() => {
                  try {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  } catch (e) {}
                  setIsAdding(true);
                }}
              >
                <Text style={styles.addDeviceIcon}>+</Text>
                <Text style={styles.addDeviceText}>Pair Another Vue Lite Frame</Text>
              </Pressable>
            )}

            <View style={{ height: 40 }} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#0F121C',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 12,
    paddingHorizontal: 20,
    maxHeight: '85%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  handleBar: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignSelf: 'center',
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  modalTitle: {
    color: theme.colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  modalSubtitle: {
    color: theme.colors.textTertiary,
    fontSize: 12,
    marginTop: 2,
  },
  closeBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: theme.radius.full,
  },
  closeBtnText: {
    color: theme.colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
  scrollList: {
    paddingBottom: 20,
  },
  deviceCard: {
    backgroundColor: 'rgba(26, 31, 46, 0.8)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    padding: 16,
    marginBottom: 12,
  },
  activeDeviceCard: {
    borderColor: theme.colors.primary,
    backgroundColor: 'rgba(30, 41, 75, 0.9)',
  },
  deviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  deviceIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deviceIcon: {
    fontSize: 24,
  },
  deviceInfo: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deviceName: {
    color: theme.colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  activeBadge: {
    backgroundColor: 'rgba(78, 117, 255, 0.25)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  activeBadgeText: {
    color: theme.colors.primaryLight,
    fontSize: 9,
    fontWeight: '800',
  },
  deviceMeta: {
    color: theme.colors.textTertiary,
    fontSize: 12,
    marginTop: 2,
  },
  telemetryRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 6,
  },
  telemetryText: {
    color: theme.colors.textSecondary,
    fontSize: 11,
    fontWeight: '500',
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 14,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  connBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.radius.sm,
  },
  connBtnConnect: {
    backgroundColor: theme.colors.primary,
  },
  connBtnDisconnect: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  connBtnText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  connBtnTextDisconnect: {
    color: theme.colors.textSecondary,
  },
  unpairBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  unpairBtnText: {
    color: theme.colors.accentRed,
    fontSize: 12,
    fontWeight: '500',
  },
  addDeviceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: theme.radius.lg,
    paddingVertical: 16,
    marginTop: 8,
  },
  addDeviceIcon: {
    color: theme.colors.primaryLight,
    fontSize: 18,
    fontWeight: '600',
  },
  addDeviceText: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  addForm: {
    backgroundColor: 'rgba(26, 31, 46, 0.9)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    padding: 16,
    marginTop: 10,
  },
  formTitle: {
    color: theme.colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
  input: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    color: '#FFF',
    padding: 12,
    fontSize: 14,
    marginBottom: 12,
  },
  formRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  formLabel: {
    color: theme.colors.textSecondary,
    fontSize: 13,
  },
  pillGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  modelPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radius.sm,
  },
  selectedPill: {
    backgroundColor: theme.colors.primary,
  },
  modelPillText: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  selectedPillText: {
    color: '#FFF',
  },
  formActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  cancelBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  cancelBtnText: {
    color: theme.colors.textSecondary,
    fontSize: 13,
  },
  pairConfirmBtn: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: theme.radius.sm,
  },
  pairConfirmBtnText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '600',
  },
});
