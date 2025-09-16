import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import {
  Appbar,
  Card,
  Title,
  Button,
  Divider,
} from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import CompanyHeader from '../components/CompanyHeader';
import InvoiceDetailsForm from '../components/InvoiceDetailsForm';
import CustomerForm from '../components/CustomerForm';
import ItemsForm from '../components/ItemsForm';
import InvoiceSummary from '../components/InvoiceSummary';
import { generatePDF, previewPDF } from '../utils/pdfGenerator';
import {
  calculateSubtotal,
  calculateCGST,
  calculateSGST,
  calculateGrandTotal,
  amountToWords,
} from '../utils/calculations';

const InvoiceScreen = () => {
  const [invoiceDetails, setInvoiceDetails] = useState({
    invoiceNo: '',
    date: new Date().toISOString().split('T')[0].split('-').reverse().join('.'),
    poNo: '',
    poDate: '',
    dcNo: '',
    dcDate: '',
  });

  const [customer, setCustomer] = useState({
    name: '',
    address1: '',
    address2: '',
    city: '',
    pincode: '',
    gstin: '',
  });

  const [items, setItems] = useState([
    {
      id: 1,
      particulars: '',
      hsnCode: '',
      quantity: '',
      unitPrice: '',
    },
  ]);

  const [isGenerating, setIsGenerating] = useState(false);

  // Calculate totals
  const subtotal = calculateSubtotal(items);
  const cgst = calculateCGST(subtotal);
  const sgst = calculateSGST(subtotal);
  const grandTotal = calculateGrandTotal(subtotal);
  const amountInWords = amountToWords(grandTotal);

  const handleGeneratePDF = async () => {
    // Validate required fields
    if (!invoiceDetails.invoiceNo.trim()) {
      Alert.alert('Error', 'Please enter Invoice Number');
      return;
    }
    if (!customer.name.trim()) {
      Alert.alert('Error', 'Please enter Customer Name');
      return;
    }
    if (!customer.address1.trim()) {
      Alert.alert('Error', 'Please enter Customer Address');
      return;
    }
    if (!customer.city.trim()) {
      Alert.alert('Error', 'Please enter Customer City');
      return;
    }
    
    // Check if at least one item is filled
    const validItems = items.filter(item => 
      item.particulars.trim() && 
      item.hsnCode.trim() && 
      item.quantity && 
      item.unitPrice
    );
    
    if (validItems.length === 0) {
      Alert.alert('Error', 'Please add at least one item');
      return;
    }

    setIsGenerating(true);
    
    try {
      const invoiceData = {
        invoiceDetails,
        customer,
        items: validItems,
        calculations: {
          subtotal,
          cgst,
          sgst,
          grandTotal,
          amountInWords,
        },
      };
      
      await generatePDF(invoiceData);
      Alert.alert('Success', 'Invoice PDF generated and shared successfully!');
    } catch (error) {
      console.error('PDF Generation Error:', error);
      Alert.alert('Error', 'Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePreviewPDF = async () => {
    // Validate required fields
    if (!invoiceDetails.invoiceNo.trim()) {
      Alert.alert('Error', 'Please enter Invoice Number');
      return;
    }
    if (!customer.name.trim()) {
      Alert.alert('Error', 'Please enter Customer Name');
      return;
    }
    if (!customer.address1.trim()) {
      Alert.alert('Error', 'Please enter Customer Address');
      return;
    }
    if (!customer.city.trim()) {
      Alert.alert('Error', 'Please enter Customer City');
      return;
    }
    
    // Check if at least one item is filled
    const validItems = items.filter(item => 
      item.particulars.trim() && 
      item.hsnCode.trim() && 
      item.quantity && 
      item.unitPrice
    );
    
    if (validItems.length === 0) {
      Alert.alert('Error', 'Please add at least one item');
      return;
    }

    setIsGenerating(true);
    
    try {
      const invoiceData = {
        invoiceDetails,
        customer,
        items: validItems,
        calculations: {
          subtotal,
          cgst,
          sgst,
          grandTotal,
          amountInWords,
        },
      };
      
      await previewPDF(invoiceData);
    } catch (error) {
      console.error('PDF Preview Error:', error);
      Alert.alert('Error', 'Failed to preview PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Form',
      'Are you sure you want to reset all fields? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            setInvoiceDetails({
              invoiceNo: '',
              date: new Date().toISOString().split('T')[0].split('-').reverse().join('.'),
              poNo: '',
              poDate: '',
              dcNo: '',
              dcDate: '',
            });
            setCustomer({
              name: '',
              address1: '',
              address2: '',
              city: '',
              pincode: '',
              gstin: '',
            });
            setItems([
              {
                id: 1,
                particulars: '',
                hsnCode: '',
                quantity: '',
                unitPrice: '',
              },
            ]);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Appbar.Header>
          <Appbar.Content title="InvoicePro" />
          <Appbar.Action 
            icon="refresh" 
            onPress={handleReset}
            accessibilityLabel="Reset Form"
          />
        </Appbar.Header>
        
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <CompanyHeader />
          
          <Card style={styles.card}>
            <Card.Content>
              <Title>Invoice Details</Title>
              <InvoiceDetailsForm 
                data={invoiceDetails}
                onChange={setInvoiceDetails}
              />
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Title>Customer Details</Title>
              <CustomerForm 
                data={customer}
                onChange={setCustomer}
              />
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Title>Items</Title>
              <ItemsForm 
                items={items}
                onChange={setItems}
              />
            </Card.Content>
          </Card>

          <Card style={styles.card}>
            <Card.Content>
              <Title>Invoice Summary</Title>
              <InvoiceSummary 
                subtotal={subtotal}
                cgst={cgst}
                sgst={sgst}
                grandTotal={grandTotal}
                amountInWords={amountInWords}
              />
            </Card.Content>
          </Card>

          <View style={styles.generateButtonContainer}>
            <Button
              mode="outlined"
              onPress={handlePreviewPDF}
              loading={isGenerating}
              disabled={isGenerating}
              style={[styles.generateButton, styles.previewButton]}
              contentStyle={styles.generateButtonContent}
            >
              {isGenerating ? 'Loading...' : 'Preview Invoice'}
            </Button>
            
            <Button
              mode="contained"
              onPress={handleGeneratePDF}
              loading={isGenerating}
              disabled={isGenerating}
              style={styles.generateButton}
              contentStyle={styles.generateButtonContent}
            >
              {isGenerating ? 'Generating PDF...' : 'Generate Invoice PDF'}
            </Button>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  generateButtonContainer: {
    marginTop: 16,
    marginBottom: 32,
    gap: 12,
  },
  generateButton: {
    borderRadius: 8,
  },
  previewButton: {
    borderColor: '#1976d2',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  halfButton: {
    flex: 1,
  },
  shareButton: {
    borderColor: '#1976d2',
  },
  generateButtonContent: {
    paddingVertical: 8,
  },
});

export default InvoiceScreen;
