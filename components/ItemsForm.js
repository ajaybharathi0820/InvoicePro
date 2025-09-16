import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Text, IconButton, Divider } from 'react-native-paper';
import { calculateItemAmount, formatAmount } from '../utils/calculations';

const ItemsForm = ({ items, onChange }) => {
  const addItem = () => {
    const newItem = {
      id: items.length + 1,
      particulars: '',
      hsnCode: '',
      quantity: '',
      unitPrice: '',
    };
    onChange([...items, newItem]);
  };

  const removeItem = (id) => {
    if (items.length > 1) {
      onChange(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id, field, value) => {
    onChange(items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  return (
    <View style={styles.container}>
      {items.map((item, index) => (
        <View key={item.id} style={styles.itemContainer}>
          <View style={styles.itemHeader}>
            <Text style={styles.itemNumber}>Item {index + 1}</Text>
            {items.length > 1 && (
              <IconButton
                icon="delete"
                size={20}
                onPress={() => removeItem(item.id)}
                style={styles.deleteButton}
              />
            )}
          </View>
          
          <TextInput
            label="Particulars *"
            value={item.particulars}
            onChangeText={(value) => updateItem(item.id, 'particulars', value)}
            style={styles.input}
            mode="outlined"
            multiline
          />
          
          <TextInput
            label="HSN/SAC Code *"
            value={item.hsnCode}
            onChangeText={(value) => updateItem(item.id, 'hsnCode', value)}
            style={styles.input}
            mode="outlined"
            placeholder="e.g., 84229090"
          />
          
          <View style={styles.row}>
            <TextInput
              label="Qty/No *"
              value={item.quantity}
              onChangeText={(value) => updateItem(item.id, 'quantity', value)}
              style={[styles.input, styles.quarterInput]}
              mode="outlined"
              keyboardType="numeric"
            />
            <TextInput
              label="Unit Price *"
              value={item.unitPrice}
              onChangeText={(value) => updateItem(item.id, 'unitPrice', value)}
              style={[styles.input, styles.quarterInput]}
              mode="outlined"
              keyboardType="numeric"
            />
            <View style={[styles.quarterInput, styles.amountContainer]}>
              <Text style={styles.amountLabel}>Amount</Text>
              <Text style={styles.amountValue}>
                {formatAmount(calculateItemAmount(item.quantity, item.unitPrice))}
              </Text>
            </View>
          </View>
          
          {index < items.length - 1 && <Divider style={styles.divider} />}
        </View>
      ))}
      
      <Button
        mode="outlined"
        onPress={addItem}
        style={styles.addButton}
        icon="plus"
      >
        Add Item
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  itemContainer: {
    marginBottom: 16,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976d2',
  },
  deleteButton: {
    margin: 0,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  input: {
    backgroundColor: 'white',
    marginBottom: 12,
  },
  quarterInput: {
    flex: 0.3,
  },
  amountContainer: {
    justifyContent: 'flex-end',
    paddingBottom: 8,
  },
  amountLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  amountValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976d2',
  },
  divider: {
    marginTop: 8,
  },
  addButton: {
    marginTop: 8,
  },
});

export default ItemsForm;
