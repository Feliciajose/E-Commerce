import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../store/slices/cartSlice';
import api from '../utils/api';
import { toast } from 'sonner';
import { CreditCard, MapPin } from 'lucide-react';

export default function Checkout() {
  const { items, total } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    city: '',
    state: '',
    zip: '',
    country: ''
  });

  const handleInputChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        items: items.map((item) => ({
          product_id: item.id,
          product_name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        shipping_address: shippingAddress
      };

      const orderResponse = await api.post('/orders', orderData);
      const order = orderResponse.data;

      const checkoutData = {
        order_id: order.id,
        origin_url: window.location.origin
      };

      const checkoutResponse = await api.post('/payments/checkout', checkoutData);
      
      if (checkoutResponse.data.url) {
        window.location.href = checkoutResponse.data.url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error(error.response?.data?.detail || 'Checkout failed');
      setLoading(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen" data-testid="checkout-page">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-heading font-bold text-5xl text-gray-800 mb-12" data-testid="checkout-title">
          Checkout
        </h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="glass-card rounded-2xl p-8" data-testid="shipping-section">
            <div className="flex items-center space-x-2 mb-6">
              <MapPin className="w-6 h-6 text-primary" />
              <h2 className="font-heading font-bold text-2xl text-gray-800">
                Shipping Address
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Street Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={shippingAddress.address}
                  onChange={handleInputChange}
                  className="input-glass w-full"
                  required
                  data-testid="address-input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={shippingAddress.city}
                  onChange={handleInputChange}
                  className="input-glass w-full"
                  required
                  data-testid="city-input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  State/Province
                </label>
                <input
                  type="text"
                  name="state"
                  value={shippingAddress.state}
                  onChange={handleInputChange}
                  className="input-glass w-full"
                  required
                  data-testid="state-input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ZIP/Postal Code
                </label>
                <input
                  type="text"
                  name="zip"
                  value={shippingAddress.zip}
                  onChange={handleInputChange}
                  className="input-glass w-full"
                  required
                  data-testid="zip-input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  value={shippingAddress.country}
                  onChange={handleInputChange}
                  className="input-glass w-full"
                  required
                  data-testid="country-input"
                />
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-8" data-testid="order-summary">
            <h2 className="font-heading font-bold text-2xl text-gray-800 mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between" data-testid={`summary-item-${item.id}`}>
                  <span className="text-gray-700">
                    {item.name} x {item.quantity}
                  </span>
                  <span className="font-semibold text-gray-800">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}

              <div className="border-t border-gray-300/30 pt-4 flex justify-between">
                <span className="font-bold text-gray-800 text-lg">Total</span>
                <span className="font-bold text-primary text-2xl" data-testid="checkout-total">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-8" data-testid="payment-section">
            <div className="flex items-center space-x-2 mb-4">
              <CreditCard className="w-6 h-6 text-primary" />
              <h2 className="font-heading font-bold text-2xl text-gray-800">
                Payment
              </h2>
            </div>
            <p className="text-gray-600 mb-6">
              You will be redirected to Stripe to complete your payment securely.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
              data-testid="place-order-button"
            >
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}