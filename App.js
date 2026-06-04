import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, StatusBar } from 'react-native';
import CryptoList from './CryptoList';
export default function App() {
  return (
    <SafeAreaView style={styles.rootcontainer}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>CryptoTracker</Text>
      </View>
      <CryptoList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  rootcontainer: {
    flex: 1,
    backgroundColor: '#b3b08a',
  },
  header: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1e1111',
    backgroundColor: '#022143',
    padding: 20,
    width: '100%',
  },
  headerTitle: {
    fontWeight: 'bold',
    alignSelf: 'center',
    fontSize: 24,
    color: '#d4c32b',
    letterSpacing: 1,
  },
});
