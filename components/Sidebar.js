import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Sidebar = () => {
  return (
    <View style={styles.sidebar}>
      <Text style={styles.title}>Tamil 247 Letters</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  sidebar: {
    padding: 16,
    backgroundColor: '#6200ea'
  },
  title: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold'
  }
});

export default Sidebar;
