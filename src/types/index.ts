export interface GlassesDevice {
  id: string;
  name: string;
  model: 'Vue Lite 1' | 'Vue Lite 2' | 'Vue Lite Cyxus';
  frameStyle: 'Classic Square' | 'Round Titanium' | 'Cat Eye' | 'Aviator';
  color: string;
  isConnected: boolean;
  isPaired: boolean;
  rssi: number; // e.g. -45 dBm
  batteryLeft: number; // 0-100%
  batteryRight: number; // 0-100%
  isCharging: boolean;
  firmwareVersion: string;
  lastConnected: string;
  lastKnownLocation: {
    latitude: number;
    longitude: number;
    address: string;
    timestamp: string;
  };
}

export type GestureType =
  | 'tap_single'
  | 'tap_double'
  | 'tap_triple'
  | 'long_press'
  | 'slide_forward'
  | 'slide_backward';

export type GestureSide = 'left' | 'right';

export type ShortcutAction =
  | 'play_pause'
  | 'next_track'
  | 'prev_track'
  | 'voice_assistant'
  | 'volume_up'
  | 'volume_down'
  | 'transcribe_ai'
  | 'mute_mic'
  | 'find_phone'
  | 'ambient_boost'
  | 'toggle_posture_alarm';

export interface ShortcutMapping {
  id: string;
  side: GestureSide;
  gesture: GestureType;
  action: ShortcutAction;
  label: string;
  enabled: boolean;
}

export interface AudioSettings {
  volume: number; // 0-100
  preset: 'balanced' | 'vocals' | 'bass' | 'podcast' | 'immersive';
  spatialAudio: boolean;
  noiseIsolation: boolean;
  earDetection: boolean;
  volumeBoost: boolean;
}

export interface PostureSettings {
  enabled: boolean;
  sensitivity: 'low' | 'medium' | 'high';
  alertDelaySeconds: number;
}
