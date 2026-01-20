import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { Package, Clock, Truck, CheckCircle, XCircle } from 'lucide-react';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'processing':
        return <Package className="w-5 h-5 text-blue-600" />;
      case 'shipped':
        return <Truck className="w-5 h-5 text-purple-600" />;
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Package className="w-5 h-5 text-gray-600" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="loading-state">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen" data-testid="orders-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-heading font-bold text-5xl text-gray-800 mb-12" data-testid="orders-title">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="text-center py-16" data-testid="no-orders">
            <Package className="w-24 h-24 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No orders yet</p>
          </div>
        ) : (
          <div className="space-y-6" data-testid="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="glass-card rounded-2xl p-8" data-testid={`order-${order.id}`}>
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Order ID</p>
                    <p className="font-mono text-gray-800 font-semibold" data-testid="order-id">
                      {order.id.slice(0, 8)}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(order.status)}
                    <span
                      className="px-4 py-2 rounded-full text-sm font-semibold capitalize"
                      style={{
                        backgroundColor:
                          order.status === 'delivered'
                            ? '#D1FAE5'
                            : order.status === 'shipped'
                            ? '#E0E7FF'
                            : order.status === 'processing'
                            ? '#DBEAFE'
                            : order.status === 'cancelled'
                            ? '#FEE2E2'
                            : '#FEF3C7',
                        color:
                          order.status === 'delivered'
                            ? '#065F46'
                            : order.status === 'shipped'
                            ? '#4C1D95'
                            : order.status === 'processing'
                            ? '#1E40AF'
                            : order.status === 'cancelled'
                            ? '#991B1B'
                            : '#92400E'
                      }}
                      data-testid="order-status"
                    >
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between" data-testid={`order-item-${index}`}>
                      <span className="text-gray-700">
                        {item.product_name} x {item.quantity}
                      </span>
                      <span className="font-semibold text-gray-800">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-300/30 pt-4 flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">Order Date</p>
                    <p className="text-gray-800 font-medium" data-testid="order-date">
                      {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Total</p>
                    <p className="text-2xl font-bold text-primary" data-testid="order-total">
                      ${order.total_amount.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-300/30">
                  <p className="text-sm text-gray-600 mb-1">Shipping Address</p>
                  <p className="text-gray-800" data-testid="order-address">
                    {order.shipping_address.address}, {order.shipping_address.city},{' '}
                    {order.shipping_address.state} {order.shipping_address.zip},{' '}
                    {order.shipping_address.country}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}