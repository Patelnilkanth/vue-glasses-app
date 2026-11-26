import React, { useState, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme } from './src/constants/theme';
import { useGlassesStore } from './src/store/useGlassesStore';
import { Header } from './src/components/common/Header';
import { TabNavigation, TabId } from './src/components/common/TabNavigation';
import { DashboardView } from './src/components/dashboard/DashboardView';
import { ShortcutsScreen } from './src/components/shortcuts/ShortcutsScreen';
import { AudioEqScreen } from './src/components/audio/AudioEqScreen';
import { SettingsScreen } from './src/components/settings/SettingsScreen';
import { FindGlassesScreen } from './src/components/find/FindGlassesScreen';
import { DeviceManagerModal } from './src/components/devices/DeviceManagerModal';

export default function App() {
  const { init, devices, activeDeviceId } = useGlassesStore();
  const [currentTab, setCurrentTab] = useState<TabId>('dashboard');
  const [showDeviceModal, setShowDeviceModal] = useState(false);
  const [showFindScreen, setShowFindScreen] = useState(false);

  useEffect(() => {
    const cleanup = init();
    return () => {
      cleanup();
    };
  }, [init]);

  const activeDevice = devices.find((d) => d.id === activeDeviceId) || devices[0];

  const renderActiveScreen = () => {
    if (showFindScreen) {
      return <FindGlassesScreen />;
    }

    switch (currentTab) {
      case 'dashboard':
        return (
          <DashboardView
            onOpenFindGlasses={() => setShowFindScreen(true)}
            onOpenAudioSettings={() => setCurrentTab('audio')}
            onOpenDevices={() => setShowDeviceModal(true)}
          />
        );
      case 'shortcuts':
        return <ShortcutsScreen />;
      case 'audio':
        return <AudioEqScreen />;
      case 'settings':
        return <SettingsScreen />;
    }
  };

  const handleSelectTab = (tab: TabId) => {
    setShowFindScreen(false);
    setCurrentTab(tab);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {/* Top App Header with Active Device Badge */}
      <Header
        activeDevice={activeDevice}
        onOpenDevices={() => setShowDeviceModal(true)}
      />

      {/* Active Screen View */}
      <View style={styles.body}>{renderActiveScreen()}</View>

      {/* Translucent Bottom Navigation Bar */}
      <TabNavigation
        currentTab={showFindScreen ? 'dashboard' : currentTab}
        onSelectTab={handleSelectTab}
      />

      {/* Multi-Device Connection & Pairing Modal */}
      <DeviceManagerModal
        visible={showDeviceModal}
        onClose={() => setShowDeviceModal(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  body: {
    flex: 1,
  },
});
