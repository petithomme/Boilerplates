import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <View style={styles.card}>
        <Text role="heading" style={styles.title}>React Native Starter</Text>
        <Text style={styles.subtitle}>Hello, world!</Text>
        <Text accessibilityLiveRegion="polite" style={styles.count}>Count: {count}</Text>
        <View style={styles.buttons}>
          <Button title="Increase" onPress={() => setCount(value => value + 1)} />
          <Button title="Decrease" onPress={() => setCount(value => value - 1)} />
          <Button title="Reset" onPress={() => setCount(0)} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f3f4f6', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { width: '100%', maxWidth: 440, padding: 28, gap: 20, borderRadius: 16, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: '700', color: '#172033' },
  subtitle: { fontSize: 18, color: '#475569' },
  count: { fontSize: 32, fontWeight: '600', color: '#172033' },
  buttons: { gap: 12 },
});
