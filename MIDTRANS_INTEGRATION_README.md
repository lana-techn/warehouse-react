# Midtrans Integration Guide

## Overview
Aplikasi ini telah diintegrasikan dengan Midtrans payment gateway untuk memproses pembayaran transaksi.

## Flow Pembayaran

### 1. Create Transaction
```
User fills transaction form → Submit → API call to /transactions
```

### 2. API Response
```json
{
  "data": {
    "transaction_id": 1,
    "order_id": "ORDER_1754233793_1",
    "payment_token": "32c33f5e-37f4-4b9a-8268-4bbe4a0476d4"
  },
  "message": "Transaction created successfully"
}
```

### 3. Payment Flow
```
Create Transaction → Get Payment Token → Navigate to PaymentPage → Midtrans Payment → TransactionSuccess
```

## Configuration

### 1. Midtrans Configuration
File: `src/config/midtrans.ts`

```typescript
export const MIDTRANS_CONFIG = {
  CLIENT_KEY: 'SB-Mid-client-your-client-key', // Replace with your actual client key
  IS_PRODUCTION: false, // Set to true for production
  SNAP_URL: 'https://app.sandbox.midtrans.com/snap/snap.js', // Sandbox
};
```

### 2. Environment Setup

#### Sandbox (Development)
- Client Key: `SB-Mid-client-*`
- Snap URL: `https://app.sandbox.midtrans.com/snap/snap.js`

#### Production
- Client Key: `Mid-client-*`
- Snap URL: `https://app.midtrans.com/snap/snap.js`

## Components

### 1. PaymentPage (`src/pages/transactions/PaymentPage.tsx`)
- Menampilkan halaman pembayaran Midtrans
- Memuat script Midtrans secara dinamis
- Menangani callback pembayaran

### 2. useCreateTransaction Hook
- Mengupdate flow untuk mengarahkan ke PaymentPage
- Menyimpan payment token untuk proses pembayaran

## Payment Callbacks

### Success
```typescript
onSuccess: (result) => {
  // Navigate to TransactionSuccess page
  navigate('/transactions/success', { state: { ... } });
}
```

### Pending
```typescript
onPending: (result) => {
  // Handle pending payment
  alert('Payment is pending. Please complete the payment.');
}
```

### Error
```typescript
onError: (result) => {
  // Handle payment error
  setError('Payment failed. Please try again.');
}
```

### Close
```typescript
onClose: () => {
  // User closed payment popup
  navigate('/transactions');
}
```

## Setup Instructions

### 1. Get Midtrans Credentials
1. Daftar di [Midtrans Dashboard](https://dashboard.midtrans.com/)
2. Dapatkan Client Key untuk Sandbox dan Production
3. Update `src/config/midtrans.ts` dengan Client Key yang benar

### 2. Update Configuration
```typescript
// src/config/midtrans.ts
export const MIDTRANS_CONFIG = {
  CLIENT_KEY: 'SB-Mid-client-YOUR_ACTUAL_CLIENT_KEY',
  IS_PRODUCTION: false, // Set to true for production
  SNAP_URL: 'https://app.sandbox.midtrans.com/snap/snap.js',
};
```

### 3. Test Payment
1. Buat transaksi baru
2. Sistem akan mengarahkan ke halaman pembayaran
3. Gunakan kartu test Midtrans untuk testing

## Test Cards (Sandbox)

### Credit Card
- **Card Number**: 4811 1111 1111 1114
- **CVV**: 123
- **Expiry**: 12/25

### Bank Transfer
- **BCA**: 1111-1111-1111
- **BNI**: 1111-1111-1111
- **BRI**: 1111-1111-1111

### E-Wallet
- **GoPay**: 08123456789
- **OVO**: 08123456789
- **DANA**: 08123456789

## Error Handling

### Common Issues

#### 1. Script Loading Error
```typescript
script.onerror = () => {
  setError('Failed to load payment gateway. Please check your internet connection.');
};
```

#### 2. Invalid Client Key
- Pastikan Client Key sesuai dengan environment (Sandbox/Production)
- Check di Midtrans Dashboard

#### 3. Popup Blocker
- User perlu mengizinkan popup untuk domain aplikasi
- Fallback: Reload payment button

## Security Notes

### 1. Client Key
- Client Key aman untuk digunakan di frontend
- Jangan expose Server Key di frontend

### 2. Payment Token
- Token hanya valid untuk satu kali pembayaran
- Token memiliki expiry time

### 3. HTTPS
- Midtrans memerlukan HTTPS untuk production
- Gunakan HTTP hanya untuk development local

## Production Deployment

### 1. Update Configuration
```typescript
export const MIDTRANS_CONFIG = {
  CLIENT_KEY: 'Mid-client-YOUR_PRODUCTION_CLIENT_KEY',
  IS_PRODUCTION: true,
  SNAP_URL: 'https://app.midtrans.com/snap/snap.js',
};
```

### 2. SSL Certificate
- Pastikan aplikasi menggunakan HTTPS
- Midtrans tidak akan bekerja dengan HTTP di production

### 3. Domain Whitelist
- Tambahkan domain production di Midtrans Dashboard
- Update notification URL jika diperlukan

## Monitoring

### 1. Midtrans Dashboard
- Monitor transaksi di dashboard
- Check payment status dan logs

### 2. Application Logs
- Monitor console logs untuk error
- Track payment success/failure rates

### 3. Webhook (Optional)
- Setup webhook untuk real-time payment notifications
- Handle payment status updates

## Troubleshooting

### 1. Payment Not Opening
- Check popup blocker settings
- Verify Client Key configuration
- Check network connectivity

### 2. Payment Failing
- Verify payment token validity
- Check Midtrans dashboard for errors
- Test with different payment methods

### 3. Script Loading Issues
- Check internet connection
- Verify Snap URL configuration
- Check browser console for errors

## Support

### 1. Midtrans Documentation
- [Midtrans Docs](https://docs.midtrans.com/)
- [Snap Integration](https://docs.midtrans.com/docs/snap-integration-guide)

### 2. Midtrans Support
- Email: support@midtrans.com
- WhatsApp: +62-21-3000-0000

### 3. Application Support
- Check application logs
- Verify configuration settings
- Test with sandbox environment first
