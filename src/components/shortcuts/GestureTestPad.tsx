import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../../constants/theme';
import { useGlassesStore } from '../../store/useGlassesStore';
import { GestureSide } from '../../types';

interface GestureTestPadProps {
  side: GestureSide;
}

export const GestureTestPad: React.FC<GestureTestPadProps> = ({ side }) => {
  const { simulateGesture } = useGlassesStore();
  const [padMessage, setPadMessage] = useState('Touch or Swipe anywhere on this pad');
  const tapCount = useRef(0);
  const tapTimer = useRef<any>(null);
  const touchStartX = useRef(0);
  const holdTimer = useRef<any>(null);

  const resetPadMessage = () => {
    setTimeout(() => {
      setPadMessage('Touch or Swipe anywhere on this pad');
    }, 1800);
  };

  const handleTouchStart = (e: any) => {
    touchStartX.current = e.nativeEvent.pageX;

    // Detect Hold gesture (2000ms)
    holdTimer.current = setTimeout(() => {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch (err) {}
      setPadMessage('⏱️ Long Press (2s) Detected!');
      simulateGesture(side, 'long_press');
      resetPadMessage();
    }, 1500);
  };

  const handleTouchEnd = (e: any) => {
    if (holdTimer.current) {
      clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }

    const touchEndX = e.nativeEvent.pageX;
    const deltaX = touchEndX - touchStartX.current;

    // Detect Swipe gestures
    if (Math.abs(deltaX) > 40) {
      if (deltaX > 0) {
        try {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        } catch (err) {}
        setPadMessage('👉 Slide Forward Detected!');
        simulateGesture(side, 'slide_forward');
      } else {
        try {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        } catch (err) {}
        setPadMessage('👈 Slide Backward Detected!');
        simulateGesture(side, 'slide_backward');
      }
      resetPadMessage();
      tapCount.current = 0;
      return;
    }

    // Detect Tap counts (Single, Double, Triple)
    tapCount.current += 1;
    if (tapTimer.current) {
      clearTimeout(tapTimer.current);
    }

    tapTimer.current = setTimeout(() => {
      if (tapCount.current === 1) {
        try {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        } catch (err) {}
        setPadMessage('👆 Single Tap Detected!');
        simulateGesture(side, 'tap_single');
      } else if (tapCount.current === 2) {
        try {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        } catch (err) {}
        setPadMessage('✌️ Double Tap Detected!');
        simulateGesture(side, 'tap_double');
      } else if (tapCount.current >= 3) {
        try {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        } catch (err) {}
        setPadMessage('👌 Triple Tap Detected!');
        simulateGesture(side, 'tap_triple');
      }
      resetPadMessage();
      tapCount.current = 0;
    }, 280);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Interactive Gesture Simulator</Text>
        <Text style={styles.subtitle}>
          Test touch response for {side.toUpperCase()} temple arm
        </Text>
      </View>

      <Pressable
        style={styles.touchPad}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <View style={styles.touchPadTrack}>
          <Text style={styles.trackLine}>◄  SLIDE BACK  •  TAP / HOLD  •  SLIDE FORWARD  ►</Text>
        </View>
        <Text style={styles.padPrompt}>{padMessage}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(26, 31, 46, 0.7)',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(78, 117, 255, 0.3)',
    padding: 16,
    marginTop: 8,
  },
  header: {
    marginBottom: 12,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  touchPad: {
    height: 110,
    backgroundColor: 'rgba(15, 18, 28, 0.95)',
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  touchPadTrack: {
    position: 'absolute',
    top: 10,
  },
  trackLine: {
    color: 'rgba(255, 255, 255, 0.2)',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  padPrompt: {
    color: theme.colors.primaryLight,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
});
