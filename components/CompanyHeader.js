import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Title, Text, Divider } from 'react-native-paper';
import { COMPANY_INFO } from '../constants/companyInfo';

const CompanyHeader = () => {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.headerRow}>
          <Text style={styles.invoiceTitle}>{COMPANY_INFO.invoice.title}</Text>
        </View>
        
        <View style={styles.headerRow}>
          <Text style={styles.gstin}>GSTIN: {COMPANY_INFO.gstin}</Text>
          <View style={styles.mobileContainer}>
            <Text style={styles.mobile}>Mobile: {COMPANY_INFO.contact.mobile1}</Text>
            <Text style={styles.mobile}>{COMPANY_INFO.contact.mobile2}</Text>
          </View>
        </View>
        
        <Divider style={styles.divider} />
        
        <Title style={styles.companyName}>{COMPANY_INFO.name}</Title>
        
        <View style={styles.addressContainer}>
          <Text style={styles.address}>{COMPANY_INFO.address.line1}</Text>
          <Text style={styles.address}>{COMPANY_INFO.address.line2}</Text>
          <Text style={styles.email}>EMAIL ID - {COMPANY_INFO.contact.email}</Text>
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  invoiceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
  gstin: {
    fontSize: 14,
    color: '#1976d2',
    fontWeight: '600',
  },
  mobileContainer: {
    alignItems: 'flex-end',
  },
  mobile: {
    fontSize: 14,
    color: '#1976d2',
    fontWeight: '600',
  },
  divider: {
    marginVertical: 8,
  },
  companyName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1976d2',
    textAlign: 'center',
    marginBottom: 8,
  },
  addressContainer: {
    alignItems: 'center',
  },
  address: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 2,
  },
  email: {
    fontSize: 12,
    textAlign: 'center',
  },
});

export default CompanyHeader;
