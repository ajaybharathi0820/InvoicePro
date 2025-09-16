import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput } from 'react-native-paper';

const CustomerForm = ({ data, onChange }) => {
  const updateField = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <View style={styles.container}>
      <TextInput
        label="Customer Name *"
        value={data.name}
        onChangeText={(value) => updateField('name', value)}
        style={styles.input}
        mode="outlined"
      />
      
      <TextInput
        label="Address Line 1 *"
        value={data.address1}
        onChangeText={(value) => updateField('address1', value)}
        style={styles.input}
        mode="outlined"
      />
      
      <TextInput
        label="Address Line 2"
        value={data.address2}
        onChangeText={(value) => updateField('address2', value)}
        style={styles.input}
        mode="outlined"
      />
      
      <View style={styles.row}>
        <TextInput
          label="City *"
          value={data.city}
          onChangeText={(value) => updateField('city', value)}
          style={[styles.input, styles.halfInput]}
          mode="outlined"
        />
        <TextInput
          label="Pincode *"
          value={data.pincode}
          onChangeText={(value) => updateField('pincode', value)}
          style={[styles.input, styles.halfInput]}
          mode="outlined"
          keyboardType="numeric"
        />
      </View>

      <TextInput
        label="Party's GSTIN"
        value={data.gstin}
        onChangeText={(value) => updateField('gstin', value.toUpperCase())}
        style={styles.input}
        mode="outlined"
        placeholder="e.g., 33AAEPV4465F1ZJ"
        autoCapitalize="characters"
      />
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
  },
  input: {
    backgroundColor: 'white',
    marginBottom: 12,
  },
  halfInput: {
    flex: 0.48,
  },
});

export default CustomerForm;
