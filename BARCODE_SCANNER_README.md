# Barcode Scanner Implementation

## Overview
Fitur scan barcode telah diimplementasikan menggunakan library Quagga untuk memudahkan penambahan produk dalam transaksi.

## Features
- **Real-time barcode scanning** menggunakan kamera device
- **Multiple barcode format support**: Code 128, EAN, UPC, Code 39, dll
- **Auto-product selection** berdasarkan barcode yang terdeteksi
- **Responsive UI** dengan modal scanner yang user-friendly

## Components

### 1. BarcodeScanner Component
**Location**: `src/components/BarcodeScanner.tsx`

**Props**:
- `isOpen: boolean` - Status modal scanner
- `onClose: () => void` - Callback untuk menutup modal
- `onBarcodeDetected: (barcode: string) => void` - Callback ketika barcode terdeteksi

**Features**:
- Live camera stream
- Multiple barcode format support
- Error handling untuk camera permissions
- Responsive design

### 2. Integration Points

#### StepTwo Component
**Location**: `src/pages/transactions/components/StepTwo.tsx`
- Button "Scan Barcode" di header section
- Integrasi dengan BarcodeScanner component

#### ProductModal Component  
**Location**: `src/pages/transactions/components/ProductModal.tsx`
- Button "Scan" di modal header
- Auto-selection produk berdasarkan barcode
- Auto-scroll ke produk yang terdeteksi

## Usage Flow

### 1. Dari StepTwo
1. User klik button "Scan Barcode"
2. Modal scanner terbuka
3. User scan barcode produk
4. Sistem menampilkan alert dengan barcode yang terdeteksi
5. User klik "Assign Product" untuk menambah produk

### 2. Dari ProductModal
1. User klik button "Scan" di modal header
2. Modal scanner terbuka
3. User scan barcode produk
4. Sistem otomatis mencari dan memilih produk
5. Jika ditemukan: produk auto-selected dengan quantity 1
6. Jika tidak ditemukan: alert error ditampilkan

## Barcode Matching Logic

```typescript
const product = merchantProductsResponse?.data?.merchant_products.find(
  (p) => p.product_id.toString() === barcode || 
         p.product_name.toLowerCase().includes(barcode.toLowerCase())
);
```

**Matching Criteria**:
1. **Exact match**: `product_id` sama dengan barcode
2. **Partial match**: `product_name` mengandung barcode (case-insensitive)

## Supported Barcode Formats
- Code 128
- EAN-13, EAN-8
- UPC-A, UPC-E
- Code 39, Code 39 VIN
- Codabar
- Interleaved 2 of 5

## Browser Requirements
- **HTTPS required** untuk camera access
- **Modern browsers** dengan WebRTC support
- **Camera permissions** harus diizinkan

## Error Handling
- **Camera initialization failed**: Error message dengan retry button
- **Product not found**: Alert dengan barcode yang tidak ditemukan
- **Permission denied**: Error message untuk camera access

## Styling
- Menggunakan design system yang konsisten
- Modal dengan backdrop blur
- Responsive layout untuk mobile dan desktop
- Button styling sesuai dengan theme aplikasi

## Future Enhancements
1. **Barcode generation** untuk produk baru
2. **Batch scanning** untuk multiple products
3. **Offline barcode database** untuk produk yang sering digunakan
4. **Custom barcode format** support
5. **Scan history** untuk tracking produk yang sering di-scan

## Dependencies
- `quagga`: Library untuk barcode scanning
- `@types/quagga`: TypeScript definitions (custom)

## Installation
```bash
npm install quagga
```

## Troubleshooting

### Camera tidak berfungsi
1. Pastikan menggunakan HTTPS
2. Check camera permissions di browser
3. Restart browser jika diperlukan

### Barcode tidak terdeteksi
1. Pastikan barcode jelas dan tidak rusak
2. Adjust lighting conditions
3. Pastikan barcode format didukung

### Product tidak ditemukan
1. Check apakah barcode match dengan product_id atau product_name
2. Pastikan produk tersedia di merchant products
3. Verify barcode format yang benar
