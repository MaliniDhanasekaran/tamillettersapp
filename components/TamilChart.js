import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import letters from '../data/letters';

const TamilChart = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {letters.map((letter, index) => (
        <View key={index} style={styles.box}>
          <Text style={styles.text}>{letter}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    justifyContent: 'center'
  },
  box: {
    width: 60,
    height: 60,
    margin: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 8
  },
  text: {
    fontSize: 24
  }
});

export default TamilChart;
