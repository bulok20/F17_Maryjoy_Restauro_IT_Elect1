// App.js
import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import CounterApp from './CounterApp';
import ColorChangerApp from './ColorChangerApp';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.section}>
        <CounterApp />
      </View>
      <View style={styles.section}>
        <ColorChangerApp />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    backgroundColor: '#f8f8f8',
  },
  section: {
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    overflow: 'hidden',
  },
});