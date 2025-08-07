import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import Sidebar from './components/Sidebar';
import TamilChart from './components/TamilChart';

export default function App() {
  return (
    <View style={styles.app}>
      <StatusBar barStyle="light-content" backgroundColor="#6200ea" />
      <Sidebar />
      <TamilChart />
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#fff'
  }
});
