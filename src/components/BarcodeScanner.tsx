import React, { useEffect, useRef, useState } from 'react';
import * as Quagga from 'quagga';

interface BarcodeScannerProps {
  isOpen: boolean;
  onClose: () => void;
  onBarcodeDetected: (barcode: string) => void;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({
  isOpen,
  onClose,
  onBarcodeDetected,
}) => {
  const scannerRef = useRef<HTMLDivElement>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && scannerRef.current) {
      startScanner();
    } else {
      stopScanner();
    }

    return () => {
      stopScanner();
    };
  }, [isOpen]);

  const startScanner = () => {
    if (!scannerRef.current) return;

    setIsScanning(true);
    setError(null);

    Quagga.init(
      {
        inputStream: {
          name: 'Live',
          type: 'LiveStream',
          target: scannerRef.current,
          constraints: {
            width: 640,
            height: 480,
            facingMode: 'environment', // Use back camera
          },
        },
        locator: {
          patchSize: 'medium',
          halfSample: true,
        },
        numOfWorkers: 2,
        frequency: 10,
        decoder: {
          readers: [
            'code_128_reader',
            'ean_reader',
            'ean_8_reader',
            'code_39_reader',
            'code_39_vin_reader',
            'codabar_reader',
            'upc_reader',
            'upc_e_reader',
            'i2of5_reader',
          ],
        },
        locate: true,
      },
      (err) => {
        if (err) {
          console.error('Quagga initialization error:', err);
          setError('Failed to initialize camera. Please check camera permissions.');
          setIsScanning(false);
          return;
        }
        console.log('Quagga initialization finished. Ready to start');
        Quagga.start();
      }
    );

    Quagga.onDetected((result) => {
      const code = result.codeResult.code;
      console.log('Barcode detected:', code);
      onBarcodeDetected(code);
      stopScanner();
      onClose();
    });
  };

  const stopScanner = () => {
    if (isScanning) {
      Quagga.stop();
      setIsScanning(false);
    }
  };

  const handleClose = () => {
    stopScanner();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal flex flex-1 items-center justify-center h-full fixed top-0 w-full z-50">
      <div
        onClick={handleClose}
        className="absolute w-full h-full bg-[#292D32B2] cursor-pointer"
      />
      <div className="relative flex flex-col w-[90%] max-w-[800px] h-[80%] max-h-[600px] shrink-0 rounded-3xl p-[18px] gap-5 bg-white overflow-hidden">
        <div className="modal-header flex items-center justify-between">
          <p className="font-semibold text-xl">Scan Barcode</p>
          <button
            onClick={handleClose}
            className="flex size-14 rounded-full items-center justify-center bg-monday-gray-background"
          >
            <img
              src="/assets/images/icons/close-circle-black.svg"
              className="size-6"
              alt="icon"
            />
          </button>
        </div>
        
        <div className="modal-content flex flex-1 flex-col gap-4">
          {error ? (
            <div className="flex flex-col items-center justify-center flex-1 gap-4">
              <img
                src="/assets/images/icons/error-grey.svg"
                className="size-16"
                alt="error"
              />
              <p className="text-red-500 text-center">{error}</p>
              <button
                onClick={startScanner}
                className="btn btn-primary font-semibold"
              >
                Try Again
              </button>
            </div>
          ) : (
            <>
              <div className="text-center">
                <p className="font-semibold text-lg mb-2">
                  Position the barcode within the camera view
                </p>
                <p className="text-monday-gray text-sm">
                  Make sure the barcode is clearly visible and well-lit
                </p>
              </div>
              
              <div className="flex-1 flex items-center justify-center min-h-0">
                <div
                  ref={scannerRef}
                  className="w-full h-full max-w-[640px] max-h-[480px] bg-black rounded-2xl overflow-hidden relative"
                />
              </div>
              
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={handleClose}
                  className="btn btn-red font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={stopScanner}
                  className="btn btn-primary-opacity font-semibold"
                >
                  {isScanning ? 'Stop Scanning' : 'Start Scanning'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BarcodeScanner;
