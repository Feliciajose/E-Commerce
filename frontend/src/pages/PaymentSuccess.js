import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { clearCart } from '../store/slices/cartSlice';
import api from '../utils/api';
import { CheckCircle, Loader } from 'lucide-react';

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [status, setStatus] = useState('checking');
  const [attempts, setAttempts] = useState(0);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (sessionId) {
      pollPaymentStatus();
    } else {
      navigate('/cart');
    }
  }, [sessionId]);

  const pollPaymentStatus = async () => {
    const maxAttempts = 5;
    const pollInterval = 2000;

    try {
      const response = await api.get(`/payments/status/${sessionId}`);
      
      if (response.data.payment_status === 'paid') {
        setStatus('success');
        dispatch(clearCart());
        return;
      } else if (response.data.status === 'expired') {
        setStatus('failed');
        return;
      }

      if (attempts < maxAttempts) {
        setAttempts(attempts + 1);
        setTimeout(pollPaymentStatus, pollInterval);
      } else {
        setStatus('timeout');
      }
    } catch (error) {
      console.error('Error checking payment status:', error);
      setStatus('error');
    }
  };

  if (status === 'checking') {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="payment-checking">
        <div className="text-center">
          <Loader className="w-16 h-16 text-primary mx-auto mb-4 animate-spin" />
          <h2 className="font-heading font-bold text-3xl text-gray-800 mb-2">
            Processing Payment...
          </h2>
          <p className="text-gray-600">Please wait while we confirm your payment</p>
        </div>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="payment-success">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 rounded-full bg-green-100 mx-auto mb-6 flex items-center justify-center">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>
          <h2 className="font-heading font-bold text-4xl text-gray-800 mb-4">
            Payment Successful!
          </h2>
          <p className="text-gray-600 mb-8">
            Thank you for your order. You will receive a confirmation email shortly.
          </p>
          <button
            onClick={() => navigate('/orders')}
            className="btn-primary"
            data-testid="view-orders-button"
          >
            View My Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center" data-testid="payment-failed">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 rounded-full bg-red-100 mx-auto mb-6 flex items-center justify-center">
          <CheckCircle className="w-16 h-16 text-red-600" />
        </div>
        <h2 className="font-heading font-bold text-4xl text-gray-800 mb-4">
          Payment Failed
        </h2>
        <p className="text-gray-600 mb-8">
          There was an issue processing your payment. Please try again.
        </p>
        <button
          onClick={() => navigate('/cart')}
          className="btn-primary"
          data-testid="back-to-cart-button"
        >
          Back to Cart
        </button>
      </div>
    </div>
  );
}