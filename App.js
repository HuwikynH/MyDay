import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ScheduleProvider } from './src/context/ScheduleContext';
import { DashboardScreen } from './src/screens/DashboardScreen';

export default function App() {
  return (
    <ScheduleProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
        <DashboardScreen />
      </SafeAreaView>
    </ScheduleProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E3F2FD'
  }
});
