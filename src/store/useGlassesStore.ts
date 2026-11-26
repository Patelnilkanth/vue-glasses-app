import { create } from 'zustand';
import {
  GlassesDevice,
  ShortcutMapping,
  AudioSettings,
  PostureSettings,
  GestureSide,
  GestureType,
  ShortcutAction,
} from '../types';
import { bleGlassesService } from '../services/bleGlassesService';

interface GlassesState {
  devices: GlassesDevice[];
  activeDeviceId: string;
  shortcuts: ShortcutMapping[];
  audioSettings: AudioSettings;
  postureSettings: PostureSettings;
  lastGestureEvent: { side: GestureSide; gesture: GestureType; actionLabel: string; time: number } | null;
  
  // Actions
  init: () => () => void;
  setActiveDevice: (id: string) => void;
  toggleDeviceConnection: (id: string) => void;
  pairDevice: (name: string, model: 'Vue Lite 1' | 'Vue Lite 2', frameStyle: any) => void;
  unpairDevice: (id: string) => void;
  updateShortcut: (id: string, action: ShortcutAction, label: string) => void;
  setAudioSettings: (settings: Partial<AudioSettings>) => void;
  setPostureSettings: (settings: Partial<PostureSettings>) => void;
  simulateGesture: (side: GestureSide, gesture: GestureType) => void;
  clearLastGesture: () => void;
}

const defaultShortcuts: ShortcutMapping[] = [
  // Right Temple (Primary Audio & Calls)
  {
    id: 'right-tap-single',
    side: 'right',
    gesture: 'tap_single',
    action: 'play_pause',
    label: 'Play / Pause',
    enabled: true,
  },
  {
    id: 'right-tap-double',
    side: 'right',
    gesture: 'tap_double',
    action: 'next_track',
    label: 'Next Track',
    enabled: true,
  },
  {
    id: 'right-tap-triple',
    side: 'right',
    gesture: 'tap_triple',
    action: 'prev_track',
    label: 'Previous Track',
    enabled: true,
  },
  {
    id: 'right-long-press',
    side: 'right',
    gesture: 'long_press',
    action: 'voice_assistant',
    label: 'Siri / Google Assistant',
    enabled: true,
  },
  {
    id: 'right-slide-forward',
    side: 'right',
    gesture: 'slide_forward',
    action: 'volume_up',
    label: 'Volume Up',
    enabled: true,
  },
  {
    id: 'right-slide-backward',
    side: 'right',
    gesture: 'slide_backward',
    action: 'volume_down',
    label: 'Volume Down',
    enabled: true,
  },
  
  // Left Temple (Smart Features & Productivity)
  {
    id: 'left-tap-single',
    side: 'left',
    gesture: 'tap_single',
    action: 'ambient_boost',
    label: 'Ambient Sound Pass-through',
    enabled: true,
  },
  {
    id: 'left-tap-double',
    side: 'left',
    gesture: 'tap_double',
    action: 'transcribe_ai',
    label: 'Quick AI Voice Memo',
    enabled: true,
  },
  {
    id: 'left-tap-triple',
    side: 'left',
    gesture: 'tap_triple',
    action: 'mute_mic',
    label: 'Mute / Unmute Microphone',
    enabled: true,
  },
  {
    id: 'left-long-press',
    side: 'left',
    gesture: 'long_press',
    action: 'find_phone',
    label: 'Ring My Phone',
    enabled: true,
  },
  {
    id: 'left-slide-forward',
    side: 'left',
    gesture: 'slide_forward',
    action: 'toggle_posture_alarm',
    label: 'Toggle Posture Monitor',
    enabled: true,
  },
  {
    id: 'left-slide-backward',
    side: 'left',
    gesture: 'slide_backward',
    action: 'ambient_boost',
    label: 'Toggle Whisper Mode',
    enabled: true,
  },
];

export const useGlassesStore = create<GlassesState>((set, get) => ({
  devices: bleGlassesService.getDevices(),
  activeDeviceId: 'vue-lite-01',
  shortcuts: defaultShortcuts,
  audioSettings: {
    volume: 72,
    preset: 'balanced',
    spatialAudio: true,
    noiseIsolation: true,
    earDetection: true,
    volumeBoost: false,
  },
  postureSettings: {
    enabled: true,
    sensitivity: 'medium',
    alertDelaySeconds: 15,
  },
  lastGestureEvent: null,

  init: () => {
    const unsubDevices = bleGlassesService.subscribeDevices((devices) => {
      set({ devices });
    });

    const unsubGestures = bleGlassesService.subscribeGestures(({ side, gesture }) => {
      const match = get().shortcuts.find((s) => s.side === side && s.gesture === gesture);
      if (match) {
        set({
          lastGestureEvent: {
            side,
            gesture,
            actionLabel: match.label,
            time: Date.now(),
          },
        });
      }
    });

    return () => {
      unsubDevices();
      unsubGestures();
    };
  },

  setActiveDevice: (id: string) => {
    bleGlassesService.setActiveDevice(id);
    set({ activeDeviceId: id });
  },

  toggleDeviceConnection: (id: string) => {
    bleGlassesService.toggleConnect(id);
  },

  pairDevice: (name, model, frameStyle) => {
    bleGlassesService.pairNewDevice(name, model, frameStyle);
  },

  unpairDevice: (id: string) => {
    bleGlassesService.unpairDevice(id);
    const remaining = get().devices.filter((d) => d.id !== id);
    if (remaining.length > 0 && get().activeDeviceId === id) {
      set({ activeDeviceId: remaining[0].id });
    }
  },

  updateShortcut: (id, action, label) => {
    set((state) => ({
      shortcuts: state.shortcuts.map((s) => (s.id === id ? { ...s, action, label } : s)),
    }));
  },

  setAudioSettings: (newSettings) => {
    set((state) => ({
      audioSettings: { ...state.audioSettings, ...newSettings },
    }));
  },

  setPostureSettings: (newSettings) => {
    set((state) => ({
      postureSettings: { ...state.postureSettings, ...newSettings },
    }));
  },

  simulateGesture: (side, gesture) => {
    bleGlassesService.triggerMockGesture(side, gesture);
  },

  clearLastGesture: () => {
    set({ lastGestureEvent: null });
  },
}));
