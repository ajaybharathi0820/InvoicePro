// Company information from ARPUTHAM ENGINEERING WORKS invoice
export const COMPANY_INFO = {
  name: 'ARPUTHAM ENGINEERING WORKS',
  gstin: '33FCHPK0598H1ZF',
  address: {
    line1: '17/1, INDIRA NAGAR, 12TH CROSS STREET,',
    line2: 'MENAMBEDU, AMBATTUR, CHENNAI-600053',
  },
  contact: {
    mobile1: '9941195220',
    mobile2: '7550217744',
    email: 'kesavarthanan07@gmail.com',
  },
  gst: {
    cgst: 9, // CGST 9%
    sgst: 9, // SGST 9%
    total: 18, // Total GST 18%
  },
  invoice: {
    title: 'TAX INVOICE',
    currency: 'Rs.',
  },
  footer: {
    terms: 'Material Received in Good Condition',
    receiverSignature: "Receiver's Signature",
    authorizedSignatory: 'Authorized Signatory',
    forCompany: 'For ARPUTHAM ENGINEERING WORKS',
  }
};

// Common HSN codes for engineering works
export const COMMON_HSN_CODES = [
  { code: '84229090', description: 'Dies and tools' },
  { code: '72142000', description: 'Steel bars and rods' },
  { code: '73269099', description: 'Other articles of iron or steel' },
  { code: '84799090', description: 'Machines and mechanical appliances' },
];

// States for GST (for future expansion)
export const GST_STATES = {
  'Tamil Nadu': { code: '33', cgst: 9, sgst: 9 },
  // Add more states as needed
};
