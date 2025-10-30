import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const MetricCard = ({ label, value, accent }) => {
  return (
    <View style={[styles.container, { borderColor: accent }]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color: accent }]}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#CFD8DC',
    minWidth: 120
  },
  label: {
    fontSize: 14,
    color: '#607D8B',
    marginBottom: 8,
    fontWeight: '500'
  },
  value: {
    fontSize: 22,
    fontWeight: '700'
  }
});
