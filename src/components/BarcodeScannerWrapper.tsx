import React, { Suspense, lazy, useState } from 'react';

const LazyBarcodeScanner = lazy(() => import('./BarcodeScanner'));

interface BarcodeScannerWrapperProps {
  isOpen: boolean;
  onClose: () => void;
  onBarcodeDetected: (barcode: string) => void;
}

const BarcodeScannerWrapper: React.FC<BarcodeScannerWrapperProps> = ({
  isOpen,
  onClose,
  onBarcodeDetected,
}) => {
  const [error, setError] = useState<string | null>(null);

  if (error) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 max-w-sm">
          <h3 className="text-lg font-semibold text-red-600 mb-2">Barcode Scanner Error</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => {
              setError(null);
              onClose();
            }}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  if (!isOpen) return null;

  return (
    <Suspense fallback={<div>Loading scanner...</div>}>
      <LazyBarcodeScanner
        isOpen={isOpen}
        onClose={onClose}
        onBarcodeDetected={onBarcodeDetected}
      />
    </Suspense>
  );
};

export default BarcodeScannerWrapper;
