# InvoicePro

A professional React Native invoice application for ARPUTHAM ENGINEERING WORKS.

## Features

- **Company Branding**: Pre-configured with ARPUTHAM ENGINEERING WORKS details
- **Professional Invoice Format**: Matches the exact format from your template
- **GST Calculations**: Automatic CGST (9%) + SGST (9%) calculations
- **PDF Generation**: Creates professional PDF invoices
- **Mobile-First Design**: Optimized for mobile devices using React Native Paper
- **Easy Sharing**: Share invoices via email, WhatsApp, or save to device

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npx expo start
```

3. Use Expo Go app to scan the QR code and run on your device

## Usage

1. **Enter Invoice Details**: Invoice number, date, P.O. details
2. **Add Customer Details**: Customer name and address
3. **Add Items**: Products/services with HSN codes, quantities, and prices
4. **Review Calculations**: Auto-calculated subtotal, GST, and grand total
5. **Generate PDF**: Create and share professional invoice PDF

## PDF Naming Convention

Generated PDFs are named: `CustomerName_InvoiceNo_Date.pdf`
Example: `MetalTech_183_03092025.pdf`

## Company Details

The app is pre-configured with:
- **Company**: ARPUTHAM ENGINEERING WORKS
- **GSTIN**: 33FCHPK0598H1ZF
- **Address**: 17/1, INDIRA NAGAR, 12TH CROSS STREET, MENAMBEDU, AMBATTUR, CHENNAI-600053
- **Contact**: 9941195220, 7550217744
- **Email**: arputhamganapathy@gmail.com

## Tech Stack

- React Native with Expo
- React Native Paper (Material Design)
- expo-print (PDF generation)
- expo-sharing (File sharing)

## File Structure

```
InvoicePro/
├── components/
│   ├── CompanyHeader.js
│   ├── InvoiceDetailsForm.js
│   ├── CustomerForm.js
│   ├── ItemsForm.js
│   └── InvoiceSummary.js
├── screens/
│   └── InvoiceScreen.js
├── utils/
│   ├── calculations.js
│   └── pdfGenerator.js
├── constants/
│   └── companyInfo.js
├── styles/
│   └── theme.js
└── App.js
```

## Building a Standalone Android APK / AAB (EAS Build)

You can generate a production-ready installable APK (for sideload/testing) or an AAB (for Play Store) using Expo Application Services (EAS).

### 1. Prerequisites
- Node.js + npm installed
- Expo CLI (comes via `npx` usage) – no global install required
- Expo account (create free at https://expo.dev if you don't have one)
- Project already contains `eas.json` with build profiles (`preview`, `production`, `production-apk`)

### 2. Versioning (VERY IMPORTANT)
Update `app.json` before each store release:
```jsonc
{
	"expo": {
		"version": "1.x.y",          // human-readable version
		"android": { "versionCode": N } // increment N by 1 each release
	}
}
```

### 3. Install Dependencies
```powershell
npm install
```

### 4. (Optional) Health Check
```powershell
npx expo doctor
```

### 5. Login to Expo
```powershell
npx expo login
```

### 6. Build Commands
Build Play Store bundle (AAB):
```powershell
npx eas build -p android --profile production
```

Build universal APK (sideload/testing):
```powershell
npx eas build -p android --profile production-apk
```

If you do NOT have Git installed or want to bypass VCS detection:
```powershell
$env:EAS_NO_VCS = "1"; npx eas build -p android --profile production-apk
```

### 7. Download Artifact
After the build finishes, EAS prints a build URL. Open it in the browser to download the `.apk` or `.aab`.

### 8. Submitting to Play Store (AAB)
Optionally configure submit in `eas.json`, then:
```powershell
npx eas submit -p android --profile production
```
Follow prompts for Google Play credentials (Service Account JSON).

### 9. Keystore Handling
EAS can manage a keystore automatically. To inspect:
```powershell
npx eas credentials -p android
```
If you ever need to provide your own, you can upload via the credentials command.

### 10. Common Troubleshooting
| Issue | Fix |
|-------|-----|
| Git not installed / broken | Use `$env:EAS_NO_VCS="1"` or install Git for Windows |
| Build fails on dependency mismatch | Run `npx expo install <pkg>` instead of `npm install <pkg>` |
| Hermes / JS engine crash | Temporarily switch to JSC: add `expo.jsEngine=jsc` in `gradle.properties` or set in `app.json` (SDK dependent) |
| Metro bundling errors | Run `npx expo start --clear`, fix JS errors, retry build |
| Need a quick APK instead of AAB | Use `--profile production-apk` |
| Version not updating in Play | Increment `android.versionCode` each release |

### 11. Regenerating Native Folders (If Needed)
If `android/` gets corrupted and you rely on Expo prebuild:
```powershell
Remove-Item -Recurse -Force android
npx expo prebuild --platform android
```
Then rebuild with EAS.

### 12. Clean Local Native Build Artifacts (Optional)
```powershell
Remove-Item -Recurse -Force android\.gradle, android\app\build -ErrorAction SilentlyContinue
```

---
For iOS distribution you would add an iOS profile and run `npx eas build -p ios` (macOS or Cloud only).

