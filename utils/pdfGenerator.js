import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';
import { COMPANY_INFO } from '../constants/companyInfo';
import { formatAmount, calculateItemAmount } from './calculations';

const generateHTMLContent = (invoiceData) => {
  const { invoiceDetails, customer, items, calculations } = invoiceData;
  
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          padding: 20px;
          font-size: 12px;
        }
        .invoice-container {
          max-width: 800px;
          margin: 0 auto;
          border: 2px solid #000;
        }
        .header {
          text-align: center;
          padding: 10px;
          border-bottom: 1px solid #000;
        }
        .invoice-title {
          font-size: 16px;
          font-weight: bold;
          margin-bottom: 5px;
        }
        .header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 5px;
        }
        .gstin {
          color: #1976d2;
          font-weight: bold;
        }
        .mobile {
          color: #1976d2;
          font-weight: bold;
        }
        .company-name {
          font-size: 24px;
          font-weight: bold;
          color: #1976d2;
          margin: 10px 0;
        }
        .address {
          font-size: 10px;
          margin: 2px 0;
        }
        .details-section {
          display: flex;
          border-bottom: 1px solid #000;
        }
        .customer-details {
          flex: 1;
          padding: 10px;
          border-right: 1px solid #000;
        }
        .invoice-info {
          width: 320px;
          padding: 10px;
        }
        .info-row {
          display: grid;
          grid-template-columns: 95px 55px 95px 55px;
          gap: 5px;
          margin-bottom: 5px;
          padding: 2px 0;
        }
        .info-label {
          font-weight: bold;
          font-size: 10px;
        }
        .info-value {
          text-align: left;
          font-size: 10px;
        }
        .items-table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 0;
        }
        .items-table th,
        .items-table td {
          border: 1px solid #000;
          padding: 8px;
          text-align: center;
        }
        .items-table th {
          background-color: #f5f5f5;
          font-weight: bold;
        }
        .items-table td:nth-child(2) {
          text-align: left;
        }
        .text-center {
          text-align: center;
        }
        .text-right {
          text-align: right;
        }
        .calculations {
          width: 100%;
          border-collapse: collapse;
        }
        .calculations td {
          padding: 5px 10px;
          border: 1px solid #000;
        }
        .calc-label {
          font-weight: bold;
          background-color: #f5f5f5;
          width: 140px;
        }
        .calc-value {
          text-align: right;
          width: 90px;
        }
        .words-cell {
          padding: 10px;
          font-weight: bold;
          width: 180px;
          vertical-align: top;
        }
        .total-row {
          font-weight: bold;
          font-size: 14px;
        }
        .words-section {
          padding: 10px;
          border-top: 1px solid #000;
          border-bottom: 1px solid #000;
        }
        .footer {
          display: flex;
          justify-content: space-between;
          padding: 20px 10px;
          min-height: 60px;
        }
        .signature-section {
          text-align: center;
          width: 200px;
        }
        .signature-line {
          border-top: 1px solid #000;
          margin-top: 40px;
          padding-top: 5px;
        }
      </style>
    </head>
    <body>
      <div class="invoice-container">
        <!-- Header -->
        <div class="header">
          <div class="invoice-title">${COMPANY_INFO.invoice.title}</div>
          <div class="header-row">
            <span class="gstin">GSTIN: ${COMPANY_INFO.gstin}</span>
            <div>
              <div class="mobile">Mobile: ${COMPANY_INFO.contact.mobile1}</div>
              <div class="mobile" style="margin-left: 54px;">${COMPANY_INFO.contact.mobile2}</div>
            </div>
          </div>
          <hr style="margin: 10px 0;">
          <div class="company-name">${COMPANY_INFO.name}</div>
          <div class="address">${COMPANY_INFO.address.line1}</div>
          <div class="address">${COMPANY_INFO.address.line2}</div>
          <div class="address">EMAIL ID - ${COMPANY_INFO.contact.email}</div>
        </div>

        <!-- Customer and Invoice Details -->
        <div class="details-section">
          <div class="customer-details">
            <div style="font-weight: bold; margin-bottom: 10px;">TO</div>
            <div style="font-weight: bold;">${customer.name}</div>
            <div>${customer.address1}</div>
            ${customer.address2 ? `<div>${customer.address2}</div>` : ''}
            <div>${customer.city} - ${customer.pincode}</div>
            ${customer.gstin ? `<div style="margin-top: 10px;"><strong>PARTY'S GSTIN: ${customer.gstin} STATE CODE: 33</strong></div>` : ''}
          </div>
          <div class="invoice-info">
            <div class="info-row">
              <span class="info-label">INVOICE NO :</span>
              <span class="info-value">${invoiceDetails.invoiceNo}</span>
              <span class="info-label">DATE :</span>
              <span class="info-value">${invoiceDetails.date}</span>
            </div>
            <div class="info-row">
              <span class="info-label">YOUR P.O.NO :</span>
              <span class="info-value">${invoiceDetails.poNo || ''}</span>
              <span class="info-label">DATE :</span>
              <span class="info-value">${invoiceDetails.poDate || ''}</span>
            </div>
            <div class="info-row">
              <span class="info-label">DC NO :</span>
              <span class="info-value">${invoiceDetails.dcNo || ''}</span>
              <span class="info-label">DATE :</span>
              <span class="info-value">${invoiceDetails.dcDate || ''}</span>
            </div>
          </div>
        </div>

        <!-- Items Table -->
        <table class="items-table">
          <thead>
            <tr>
              <th style="width: 50px;">S.No</th>
              <th>Particulars</th>
              <th style="width: 100px;">HSN / SAC Code</th>
              <th style="width: 80px;">Qty/No</th>
              <th style="width: 100px;">Unit Price</th>
              <th style="width: 120px;">Amount Rs.</th>
            </tr>
          </thead>
          <tbody>
            ${items.map((item, index) => `
              <tr>
                <td>${index + 1}</td>
                <td>${item.particulars}</td>
                <td>${item.hsnCode}</td>
                <td>${item.quantity}</td>
                <td>${formatAmount(item.unitPrice)}</td>
                <td>${formatAmount(calculateItemAmount(item.quantity, item.unitPrice))}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <!-- Calculations -->
        <table class="calculations">
          <tr>
            <td class="words-cell" rowspan="5">Rupees: ${calculations.amountInWords}</td>
            <td class="calc-label">Total Amount Before Tax</td>
            <td class="calc-value">${formatAmount(calculations.subtotal)}</td>
          </tr>
          <tr>
            <td class="calc-label">ADD: CGST-9%</td>
            <td class="calc-value">${formatAmount(calculations.cgst)}</td>
          </tr>
          <tr>
            <td class="calc-label">ADD: SGST-9%</td>
            <td class="calc-value">${formatAmount(calculations.sgst)}</td>
          </tr>
          <tr>
            <td class="calc-label">Tax Amount-GST</td>
            <td class="calc-value">${formatAmount(calculations.cgst + calculations.sgst)}</td>
          </tr>
          <tr class="total-row">
            <td class="calc-label">Total Amount After Tax</td>
            <td class="calc-value">${formatAmount(calculations.grandTotal)}</td>
          </tr>
        </table>

        <!-- Footer -->
        <div class="footer">
          <div style="flex: 1; padding-right: 20px;">
            <div style="font-size: 10px; margin-bottom: 20px;">${COMPANY_INFO.footer.terms}</div>
            <div class="signature-section">
              <div class="signature-line">${COMPANY_INFO.footer.receiverSignature}</div>
            </div>
          </div>
          <div class="signature-section">
            <div>${COMPANY_INFO.footer.forCompany}</div>
            <div class="signature-line">${COMPANY_INFO.footer.authorizedSignatory}</div>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  return htmlContent;
};

// Preview PDF function - opens PDF for preview
export const previewPDF = async (invoiceData) => {
  try {
    const htmlContent = generateHTMLContent(invoiceData);
    
    const { uri } = await Print.printToFileAsync({
      html: htmlContent,
      base64: false,
      width: 595, // A4 width in points (210mm)
      height: 842, // A4 height in points (297mm)
    });

    // Open PDF for preview (this will open in the device's PDF viewer)
    await Print.printAsync({
      html: htmlContent,
      width: 595,
      height: 842,
    });
  } catch (error) {
    console.error('Error previewing PDF:', error);
    throw error;
  }
};

// Generate PDF function - creates and shares invoice PDF
export const generatePDF = async (invoiceData) => {
  try {
    const { customer, invoiceDetails } = invoiceData;
    const htmlContent = generateHTMLContent(invoiceData);
    
    // Generate filename: customername_invoiceno_date.pdf
    const customerName = customer.name.replace(/[^a-zA-Z0-9]/g, '') || 'Customer';
    const invoiceNo = invoiceDetails.invoiceNo.replace(/[^a-zA-Z0-9]/g, '') || 'INV';
    const date = invoiceDetails.date.replace(/\./g, '') || new Date().toISOString().split('T')[0].replace(/-/g, '');
    const filename = `${customerName}_${invoiceNo}_${date}.pdf`;
    
    const { uri } = await Print.printToFileAsync({
      html: htmlContent,
      base64: false,
      width: 595, // A4 width in points (210mm)
      height: 842, // A4 height in points (297mm)
    });

    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Share Invoice',
        UTI: 'com.adobe.pdf',
      });
    } else {
      console.log('Sharing is not available on this platform');
    }
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};
