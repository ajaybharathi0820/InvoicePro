import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput } from 'react-native-paper';

const InvoiceDetailsForm = ({ data, onChange }) => {
  const updateField = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TextInput
          label="Invoice No *"
          value={data.invoiceNo}
          onChangeText={(value) => updateField('invoiceNo', value)}
          style={[styles.input, styles.quarterInput]}
          mode="outlined"
        />
        <TextInput
          label="Date *"
          value={data.date}
          onChangeText={(value) => updateField('date', value)}
          style={[styles.input, styles.quarterInput]}
          mode="outlined"
          placeholder="DD.MM.YYYY"
        />
      </View>
      
      <View style={styles.row}>
        <TextInput
          label="Your P.O.No"
          value={data.poNo}
          onChangeText={(value) => updateField('poNo', value)}
          style={[styles.input, styles.quarterInput]}
          mode="outlined"
        />
        <TextInput
          label="Date"
          value={data.poDate}
          onChangeText={(value) => updateField('poDate', value)}
          style={[styles.input, styles.quarterInput]}
          mode="outlined"
          placeholder="DD.MM.YYYY"
        />
      </View>
      
      <View style={styles.row}>
        <TextInput
          label="DC No."
          value={data.dcNo}
          onChangeText={(value) => updateField('dcNo', value)}
          style={[styles.input, styles.quarterInput]}
          mode="outlined"
        />
        <TextInput
          label="Date"
          value={data.dcDate}
          onChangeText={(value) => updateField('dcDate', value)}
          style={[styles.input, styles.quarterInput]}
          mode="outlined"
          placeholder="DD.MM.YYYY"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  input: {
    backgroundColor: 'white',
  },
  halfInput: {
    flex: 0.48,
  },
  quarterInput: {
    flex: 0.48,
  },
});

export default InvoiceDetailsForm;
