import { GlassesDevice, GestureType, GestureSide } from '../types';

type Listener<T> = (data: T) => void;

class BleGlassesService {
  private deviceListeners: Listener<GlassesDevice[]>[] = [];
  private gestureListeners: Listener<{ side: GestureSide; gesture: GestureType }>[] = [];
  private isScanning: boolean = false;
  private scanTimer: any = null;

  private mockDevices: GlassesDevice[] = [
    {
      id: 'vue-lite-01',
      name: 'Vue Lite - Everyday Onyx',
      model: 'Vue Lite 2',
      frameStyle: 'Classic Square',
      color: '#1E293B',
      isConnected: true,
      isPaired: true,
      rssi: -52,
      batteryLeft: 84,
      batteryRight: 81,
      isCharging: false,
      firmwareVersion: 'v2.4.1',
      lastConnected: 'Active Now',
      lastKnownLocation: {
        latitude: 37.7749,
        longitude: -122.4194,
        address: '550 Howard St, San Francisco, CA',
        timestamp: 'Just now',
      },
    },
    {
      id: 'vue-lite-02',
      name: 'Vue Lite - Blue Light Work',
      model: 'Vue Lite 1',
      frameStyle: 'Round Titanium',
      color: '#475569',
      isConnected: false,
      isPaired: true,
      rssi: -78,
      batteryLeft: 42,
      batteryRight: 40,
      isCharging: false,
      firmwareVersion: 'v2.3.8',
      lastConnected: 'Yesterday, 6:40 PM',
      lastKnownLocation: {
        latitude: 37.7833,
        longitude: -122.4167,
        address: 'Office Desk (Level 3), San Francisco, CA',
        timestamp: 'Yesterday at 6:40 PM',
      },
    },
    {
      id: 'vue-lite-03',
      name: 'Vue Lite - Polarized Sunglasses',
      model: 'Vue Lite 2',
      frameStyle: 'Aviator',
      color: '#0F172A',
      isConnected: false,
      isPaired: true,
      rssi: -90,
      batteryLeft: 100,
      batteryRight: 100,
      isCharging: true,
      firmwareVersion: 'v2.4.1',
      lastConnected: '2 days ago',
      lastKnownLocation: {
        latitude: 37.7699,
        longitude: -122.4469,
        address: 'Home (Nightstand Charger)',
        timestamp: 'Nov 24, 9:15 AM',
      },
    },
  ];

  constructor() {
    // Start periodic battery drain/charge telemetry simulation
    this.startTelemetryLoop();
  }

  public getDevices(): GlassesDevice[] {
    return [...this.mockDevices];
  }

  public subscribeDevices(listener: Listener<GlassesDevice[]>): () => void {
    this.deviceListeners.push(listener);
    listener([...this.mockDevices]);
    return () => {
      this.deviceListeners = this.deviceListeners.filter((l) => l !== listener);
    };
  }

  public subscribeGestures(
    listener: Listener<{ side: GestureSide; gesture: GestureType }>
  ): () => void {
    this.gestureListeners.push(listener);
    return () => {
      this.gestureListeners = this.gestureListeners.filter((l) => l !== listener);
    };
  }

  public triggerMockGesture(side: GestureSide, gesture: GestureType) {
    this.gestureListeners.forEach((l) => l({ side, gesture }));
  }

  public toggleConnect(deviceId: string) {
    this.mockDevices = this.mockDevices.map((d) => {
      if (d.id === deviceId) {
        const nextState = !d.isConnected;
        return {
          ...d,
          isConnected: nextState,
          lastConnected: nextState ? 'Active Now' : 'Just disconnected',
        };
      }
      // If setting this device connected, Vue Lite allows multipoint or single active
      return d;
    });
    this.notifyDevices();
  }

  public setActiveDevice(deviceId: string) {
    this.mockDevices = this.mockDevices.map((d) => ({
      ...d,
      isConnected: d.id === deviceId,
      lastConnected: d.id === deviceId ? 'Active Now' : d.lastConnected,
    }));
    this.notifyDevices();
  }

  public playFindAlert(side: 'both' | 'left' | 'right'): Promise<boolean> {
    return new Promise((resolve) => {
      // In real BLE hardware, writes 0x01 to the Piezo Transducer buzzer characteristic
      setTimeout(() => {
        resolve(true);
      }, 300);
    });
  }

  public pairNewDevice(name: string, model: 'Vue Lite 1' | 'Vue Lite 2', frameStyle: any) {
    const newDev: GlassesDevice = {
      id: `vue-lite-${Date.now().toString(36)}`,
      name,
      model,
      frameStyle,
      color: '#2563EB',
      isConnected: true,
      isPaired: true,
      rssi: -48,
      batteryLeft: 96,
      batteryRight: 95,
      isCharging: false,
      firmwareVersion: 'v2.4.1',
      lastConnected: 'Active Now',
      lastKnownLocation: {
        latitude: 37.7749,
        longitude: -122.4194,
        address: 'Current Location',
        timestamp: 'Just now',
      },
    };
    this.mockDevices.push(newDev);
    this.setActiveDevice(newDev.id);
  }

  public unpairDevice(deviceId: string) {
    this.mockDevices = this.mockDevices.filter((d) => d.id !== deviceId);
    this.notifyDevices();
  }

  private notifyDevices() {
    this.deviceListeners.forEach((l) => l([...this.mockDevices]));
  }

  private startTelemetryLoop() {
    setInterval(() => {
      // Subtle natural fluctuations in battery / RSSI to simulate live Bluetooth telemetry
      this.mockDevices = this.mockDevices.map((d) => {
        if (!d.isConnected) return d;
        const rssiJitter = Math.floor(Math.random() * 5) - 2;
        return {
          ...d,
          rssi: Math.min(-35, Math.max(-95, d.rssi + rssiJitter)),
        };
      });
      this.notifyDevices();
    }, 4000);
  }
}

export const bleGlassesService = new BleGlassesService();
