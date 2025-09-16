// Calculation utilities for invoice

// Calculate item amount (quantity * unit price)
export const calculateItemAmount = (quantity, unitPrice) => {
  return parseFloat(quantity || 0) * parseFloat(unitPrice || 0);
};

// Calculate total amount before tax
export const calculateSubtotal = (items) => {
  return items.reduce((total, item) => {
    return total + calculateItemAmount(item.quantity, item.unitPrice);
  }, 0);
};

// Calculate CGST amount
export const calculateCGST = (subtotal, cgstRate = 9) => {
  return (subtotal * cgstRate) / 100;
};

// Calculate SGST amount
export const calculateSGST = (subtotal, sgstRate = 9) => {
  return (subtotal * sgstRate) / 100;
};

// Calculate total tax amount
export const calculateTotalTax = (subtotal, cgstRate = 9, sgstRate = 9) => {
  return calculateCGST(subtotal, cgstRate) + calculateSGST(subtotal, sgstRate);
};

// Calculate grand total (subtotal + tax)
export const calculateGrandTotal = (subtotal, cgstRate = 9, sgstRate = 9) => {
  return subtotal + calculateTotalTax(subtotal, cgstRate, sgstRate);
};

// Format number to 2 decimal places
export const formatAmount = (amount) => {
  return parseFloat(amount || 0).toFixed(2);
};

// Convert number to words (Indian format)
export const numberToWords = (num) => {
  const ones = [
    '', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
    'seventeen', 'eighteen', 'nineteen'
  ];
  
  const tens = [
    '', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'
  ];
  
  const scales = ['', 'thousand', 'lakh', 'crore'];
  
  if (num === 0) return 'zero';
  
  const convertHundreds = (n) => {
    let result = '';
    
    if (n >= 100) {
      result += ones[Math.floor(n / 100)] + ' hundred ';
      n %= 100;
    }
    
    if (n >= 20) {
      result += tens[Math.floor(n / 10)] + ' ';
      n %= 10;
    }
    
    if (n > 0) {
      result += ones[n] + ' ';
    }
    
    return result;
  };
  
  let result = '';
  let scaleIndex = 0;
  
  // Handle crores
  if (num >= 10000000) {
    result += convertHundreds(Math.floor(num / 10000000)) + 'crore ';
    num %= 10000000;
  }
  
  // Handle lakhs
  if (num >= 100000) {
    result += convertHundreds(Math.floor(num / 100000)) + 'lakh ';
    num %= 100000;
  }
  
  // Handle thousands
  if (num >= 1000) {
    result += convertHundreds(Math.floor(num / 1000)) + 'thousand ';
    num %= 1000;
  }
  
  // Handle remaining hundreds, tens, and ones
  if (num > 0) {
    result += convertHundreds(num);
  }
  
  return result.trim();
};

// Convert amount to words with "only" suffix
export const amountToWords = (amount) => {
  const roundedAmount = Math.floor(parseFloat(amount));
  const words = numberToWords(roundedAmount);
  return words.charAt(0).toUpperCase() + words.slice(1) + ' only';
};
