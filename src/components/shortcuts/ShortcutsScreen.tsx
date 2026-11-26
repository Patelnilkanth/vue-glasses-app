import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Modal,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../../constants/theme';
import { useGlassesStore } from '../../store/useGlassesStore';
import { GestureSide, GestureType, ShortcutAction, ShortcutMapping } from '../../types';
import { GestureTestPad } from './GestureTestPad';

export const ShortcutsScreen: React.FC = () => {
  const { shortcuts, updateShortcut, lastGestureEvent } = useGlassesStore();
  const [selectedSide, setSelectedSide] = useState<GestureSide>('right');
  const [editingShortcut, setEditingShortcut] = useState<ShortcutMapping | null>(null);

  const availableActions: { action: ShortcutAction; label: string; icon: string; desc: string }[] = [
    { action: 'play_pause', label: 'Play / Pause', icon: '⏯️', desc: 'Toggle media playback' },
    { action: 'next_track', label: 'Next Track', icon: '⏭️', desc: 'Skip to next song or episode' },
    { action: 'prev_track', label: 'Previous Track', icon: '⏮️', desc: 'Rewind or previous track' },
    { action: 'voice_assistant', label: 'Voice Assistant', icon: '🎙️', desc: 'Activate Siri or Google Assistant' },
    { action: 'volume_up', label: 'Volume Up', icon: '🔊', desc: 'Increase listening volume' },
    { action: 'volume_down', label: 'Volume Down', icon: '🔉', desc: 'Decrease listening volume' },
    { action: 'transcribe_ai', label: 'Quick AI Voice Memo', icon: '✨', desc: 'Record thought to transcription' },
    { action: 'ambient_boost', label: 'Ambient Sound Pass', icon: '👂', desc: 'Amplify surrounding voices' },
    { action: 'mute_mic', label: 'Mute Microphone', icon: '🔇', desc: 'Mute call audio instantly' },
    { action: 'find_phone', label: 'Ring My Phone', icon: '📱', desc: 'Make paired phone ring loudly' },
    { action: 'toggle_posture_alarm', label: 'Toggle Posture Monitor', icon: '🧘', desc: 'Turn head-tilt buzzer on/off' },
  ];

  const getGestureName = (gesture: GestureType) => {
    switch (gesture) {
      case 'tap_single':
        return 'Single Tap';
      case 'tap_double':
        return 'Double Tap';
      case 'tap_triple':
        return 'Triple Tap';
      case 'long_press':
        return 'Press & Hold (2s)';
      case 'slide_forward':
        return 'Slide Forward ➔';
      case 'slide_backward':
        return 'Slide Backward ⬅';
    }
  };

  const getGestureIcon = (gesture: GestureType) => {
    switch (gesture) {
      case 'tap_single':
        return '👆';
      case 'tap_double':
        return '✌️';
      case 'tap_triple':
        return '👌';
      case 'long_press':
        return '⏱️';
      case 'slide_forward':
        return '👉';
      case 'slide_backward':
        return '👈';
    }
  };

  const currentShortcuts = shortcuts.filter((s) => s.side === selectedSide);

  const handleSelectAction = (action: ShortcutAction, label: string) => {
    if (!editingShortcut) return;
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (e) {}
    updateShortcut(editingShortcut.id, action, label);
    setEditingShortcut(null);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Screen Title */}
      <View style={styles.titleArea}>
        <Text style={styles.pageTitle}>Custom Shortcuts</Text>
        <Text style={styles.pageSubtitle}>
          Assign tactile actions to Left & Right touch temple arms
        </Text>
      </View>

      {/* Live Event Banner */}
      {lastGestureEvent && (
        <View style={styles.eventBanner}>
          <Text style={styles.eventEmoji}>⚡</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.eventTitle}>
              {lastGestureEvent.side.toUpperCase()} TEMPLE:{' '}
              {getGestureName(lastGestureEvent.gesture).toUpperCase()}
            </Text>
            <Text style={styles.eventAction}>{lastGestureEvent.actionLabel}</Text>
          </View>
        </View>
      )}

      {/* Side Selector Segmented Control */}
      <View style={styles.segmentContainer}>
        <Pressable
          style={[styles.segmentBtn, selectedSide === 'right' && styles.segmentBtnActive]}
          onPress={() => {
            try {
              Haptics.selectionAsync();
            } catch (e) {}
            setSelectedSide('right');
          }}
        >
          <Text
            style={[
              styles.segmentText,
              selectedSide === 'right' && styles.segmentTextActive,
            ]}
          >
            Right Temple (Audio & Calls)
          </Text>
        </Pressable>

        <Pressable
          style={[styles.segmentBtn, selectedSide === 'left' && styles.segmentBtnActive]}
          onPress={() => {
            try {
              Haptics.selectionAsync();
            } catch (e) {}
            setSelectedSide('left');
          }}
        >
          <Text
            style={[
              styles.segmentText,
              selectedSide === 'left' && styles.segmentTextActive,
            ]}
          >
            Left Temple (Productivity)
          </Text>
        </Pressable>
      </View>

      {/* Shortcuts List */}
      <View style={styles.listContainer}>
        {currentShortcuts.map((item) => (
          <Pressable
            key={item.id}
            style={({ pressed }) => [styles.shortcutRow, pressed && styles.pressedRow]}
            onPress={() => {
              try {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              } catch (e) {}
              setEditingShortcut(item);
            }}
          >
            <View style={styles.iconBox}>
              <Text style={styles.gestureIcon}>{getGestureIcon(item.gesture)}</Text>
            </View>

            <View style={styles.gestureDetails}>
              <Text style={styles.gestureName}>{getGestureName(item.gesture)}</Text>
              <Text style={styles.actionLabel}>{item.label}</Text>
            </View>

            <View style={styles.chevronBox}>
              <Text style={styles.chevron}>Edit ➔</Text>
            </View>
          </Pressable>
        ))}
      </View>

      {/* Live Interactive Gesture Test Pad */}
      <GestureTestPad side={selectedSide} />

      {/* Action Picker Modal */}
      <Modal visible={!!editingShortcut} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>Choose Action</Text>
                <Text style={styles.modalSubtitle}>
                  Triggered on {editingShortcut && getGestureName(editingShortcut.gesture)} (
                  {editingShortcut?.side} temple)
                </Text>
              </View>
              <Pressable
                style={styles.modalClose}
                onPress={() => setEditingShortcut(null)}
              >
                <Text style={styles.modalCloseText}>Cancel</Text>
              </Pressable>
            </View>

            <ScrollView style={styles.actionList} showsVerticalScrollIndicator={false}>
              {availableActions.map((act) => {
                const isSelected = editingShortcut?.action === act.action;
                return (
                  <Pressable
                    key={act.action}
                    style={[styles.actionOption, isSelected && styles.actionOptionSelected]}
                    onPress={() => handleSelectAction(act.action, act.label)}
                  >
                    <View style={styles.actionIconBox}>
                      <Text style={styles.actionEmoji}>{act.icon}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text
                        style={[
                          styles.actionName,
                          isSelected && { color: theme.colors.primaryLight },
                        ]}
                      >
                        {act.label}
                      </Text>
                      <Text style={styles.actionDesc}>{act.desc}</Text>
                    </View>
                    {isSelected && (
                      <View style={styles.checkmark}>
                        <Text style={styles.checkmarkText}>✓</Text>
                      </View>
                    )}
                  </Pressable>
                );
              })}
              <View style={{ height: 40 }} />
            </ScrollView>
          </View>
        </View>
      </Modal>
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
  eventBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(78, 117, 255, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(78, 117, 255, 0.35)',
    borderRadius: theme.radius.md,
    padding: 12,
    marginBottom: 16,
  },
  eventEmoji: {
    fontSize: 20,
  },
  eventTitle: {
    color: theme.colors.primaryLight,
    fontSize: 11,
    fontWeight: '800',
  },
  eventAction: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  segmentContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: theme.radius.md,
    padding: 3,
    marginBottom: 16,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: theme.radius.sm,
  },
  segmentBtnActive: {
    backgroundColor: theme.colors.primary,
  },
  segmentText: {
    color: theme.colors.textTertiary,
    fontSize: 12,
    fontWeight: '600',
  },
  segmentTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  listContainer: {
    backgroundColor: 'rgba(26, 31, 46, 0.7)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    marginBottom: 18,
  },
  shortcutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  pressedRow: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    transform: [{ scale: 0.99 }],
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  gestureIcon: {
    fontSize: 18,
  },
  gestureDetails: {
    flex: 1,
  },
  gestureName: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  actionLabel: {
    color: theme.colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 2,
  },
  chevronBox: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  chevron: {
    color: theme.colors.primaryLight,
    fontSize: 11,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#0F121C',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 18,
    paddingHorizontal: 20,
    maxHeight: '80%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    color: theme.colors.textPrimary,
    fontSize: 19,
    fontWeight: '700',
  },
  modalSubtitle: {
    color: theme.colors.textTertiary,
    fontSize: 12,
    marginTop: 2,
  },
  modalClose: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  modalCloseText: {
    color: theme.colors.primaryLight,
    fontSize: 14,
    fontWeight: '600',
  },
  actionList: {
    paddingBottom: 20,
  },
  actionOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: theme.radius.md,
    backgroundColor: 'rgba(26, 31, 46, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    marginBottom: 8,
  },
  actionOptionSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: 'rgba(78, 117, 255, 0.15)',
  },
  actionIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  actionEmoji: {
    fontSize: 18,
  },
  actionName: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  actionDesc: {
    color: theme.colors.textTertiary,
    fontSize: 11,
    marginTop: 2,
  },
  checkmark: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
