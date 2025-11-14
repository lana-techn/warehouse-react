import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import UserProfileCard from '../../components/UserProfileCard';
import { getMidtransClientKey, getMidtransSnapUrl } from '../../config/midtrans';

const PaymentPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check if we have the required payment data
  if (!state || !state.paymentToken || !state.transactionId) {
    navigate('/transactions');
    return null;
  }

  const {
    paymentToken,
    transactionId,
    customerName,
    grandTotal,
    orderId,
  } = state;

  useEffect(() => {
    const initializeMidtrans = async () => {
      try {
        setIsLoading(true);
        
        // Load Midtrans script dynamically
        const script = document.createElement('script');
        script.src = getMidtransSnapUrl();
        script.setAttribute('data-client-key', getMidtransClientKey());
        script.async = true;
        
        script.onload = () => {
          // Initialize Midtrans Snap
          if (window.snap) {
            window.snap.pay(paymentToken, {
              onSuccess: (result: any) => {
                console.log('Payment Success:', result);
                // Navigate to success page with transaction data
                navigate('/transactions/success', {
                  state: {
                    transactionId,
                    customerName,
                    grandTotal,
                    orderId,
                    paymentResult: result,
                  },
                });
              },
              onPending: (result: any) => {
                console.log('Payment Pending:', result);
                // Handle pending payment
                alert('Payment is pending. Please complete the payment.');
              },
              onError: (result: any) => {
                console.log('Payment Error:', result);
                setError('Payment failed. Please try again.');
              },
              onClose: () => {
                console.log('Payment popup closed');
                // User closed the payment popup
                navigate('/transactions');
              },
            });
          } else {
            setError('Failed to load payment gateway. Please try again.');
          }
          setIsLoading(false);
        };

        script.onerror = () => {
          setError('Failed to load payment gateway. Please check your internet connection.');
          setIsLoading(false);
        };

        document.head.appendChild(script);

        // Cleanup function
        return () => {
          if (document.head.contains(script)) {
            document.head.removeChild(script);
          }
        };
      } catch (err) {
        console.error('Error initializing Midtrans:', err);
        setError('Failed to initialize payment gateway.');
        setIsLoading(false);
      }
    };

    initializeMidtrans();
  }, [paymentToken, transactionId, customerName, grandTotal, orderId, navigate]);

  if (error) {
    return (
      <div id="main-container" className="flex flex-1">
        <Sidebar />
        <div className="flex flex-col flex-1">
          <div className="flex items-center justify-between px-6 py-4 border-b border-monday-border">
            <h1 className="font-semibold text-2xl">Payment Error</h1>
            <UserProfileCard />
          </div>
          <div className="flex flex-1 items-center justify-center">
            <div className="flex flex-col items-center gap-4 p-8 bg-white rounded-2xl shadow-lg">
              <div className="flex size-16 rounded-full items-center justify-center bg-red-100">
                <img
                  src="/assets/images/icons/close-circle-black.svg"
                  className="size-8"
                  alt="error"
                />
              </div>
              <h2 className="font-semibold text-xl text-red-600">Payment Failed</h2>
              <p className="text-gray-600 text-center max-w-md">{error}</p>
              <div className="flex gap-4">
                <button
                  onClick={() => navigate('/transactions')}
                  className="btn btn-primary font-semibold"
                >
                  Back to Transactions
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="btn btn-primary-opacity font-semibold"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="main-container" className="flex flex-1">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <div className="flex items-center justify-between px-6 py-4 border-b border-monday-border">
          <h1 className="font-semibold text-2xl">Payment</h1>
          <UserProfileCard />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="flex flex-col items-center gap-6 p-8 bg-white rounded-2xl shadow-lg max-w-md w-full mx-4">
            {isLoading ? (
              <>
                <div className="flex size-16 rounded-full items-center justify-center bg-blue-100 animate-pulse">
                  <img
                    src="/assets/images/icons/moneys-grey.svg"
                    className="size-8"
                    alt="loading"
                  />
                </div>
                <h2 className="font-semibold text-xl">Preparing Payment</h2>
                <p className="text-gray-600 text-center">
                  Please wait while we prepare your payment...
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </>
            ) : (
              <>
                <div className="flex size-16 rounded-full items-center justify-center bg-green-100">
                  <img
                    src="/assets/images/icons/moneys-grey.svg"
                    className="size-8"
                    alt="payment"
                  />
                </div>
                <h2 className="font-semibold text-xl">Payment Gateway Ready</h2>
                <p className="text-gray-600 text-center">
                  Payment popup should open automatically. If not, please check your popup blocker.
                </p>
                <button
                  onClick={() => window.location.reload()}
                  className="btn btn-primary-opacity font-semibold"
                >
                  Reload Payment
                </button>
              </>
            )}
            
            <div className="w-full p-4 bg-gray-50 rounded-xl">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Customer:</span>
                <span className="font-semibold">{customerName}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Order ID:</span>
                <span className="font-semibold text-sm">{orderId}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Amount:</span>
                <span className="font-semibold text-lg text-monday-blue">
                  Rp {grandTotal.toLocaleString('id')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Extend Window interface for Midtrans
declare global {
  interface Window {
    snap: {
      pay: (token: string, options: {
        onSuccess: (result: any) => void;
        onPending: (result: any) => void;
        onError: (result: any) => void;
        onClose: () => void;
      }) => void;
    };
  }
}

export default PaymentPage;
