import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Divider } from 'react-native-paper';
import { formatAmount } from '../utils/calculations';

const InvoiceSummary = ({ subtotal, cgst, sgst, grandTotal, amountInWords }) => {
  return (
    <View style={styles.container}>
      <View style={styles.summaryRow}>
        <Text style={styles.label}>Total Amount Before Tax:</Text>
        <Text style={styles.value}>{formatAmount(subtotal)}</Text>
      </View>
      
      <View style={styles.summaryRow}>
        <Text style={styles.label}>ADD: CGST-9%:</Text>
        <Text style={styles.value}>{formatAmount(cgst)}</Text>
      </View>
      
      <View style={styles.summaryRow}>
        <Text style={styles.label}>ADD: SGST-9%:</Text>
        <Text style={styles.value}>{formatAmount(sgst)}</Text>
      </View>
      
      <View style={styles.summaryRow}>
        <Text style={styles.label}>Tax Amount-GST:</Text>
        <Text style={styles.value}>{formatAmount(cgst + sgst)}</Text>
      </View>
      
      <Divider style={styles.divider} />
      
      <View style={[styles.summaryRow, styles.totalRow]}>
        <Text style={styles.totalLabel}>Total Amount After Tax:</Text>
        <Text style={styles.totalValue}>{formatAmount(grandTotal)}</Text>
      </View>
      
      <Divider style={styles.divider} />
      
      <View style={styles.wordsContainer}>
        <Text style={styles.wordsLabel}>Rupees: </Text>
        <Text style={styles.wordsValue}>{amountInWords}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  label: {
    fontSize: 14,
    color: '#333',
  },
  value: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  totalRow: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976d2',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976d2',
  },
  divider: {
    marginVertical: 8,
  },
  wordsContainer: {
    flexDirection: 'row',
    paddingVertical: 8,
  },
  wordsLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  wordsValue: {
    fontSize: 14,
    color: '#333',
    flex: 1,
    textTransform: 'capitalize',
  },
});

export default InvoiceSummary;
