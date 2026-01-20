import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeFromCart, updateQuantity } from '../store/slices/cartSlice';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';

export default function Cart() {
  const { items, total } = useSelector((state) => state.cart);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    dispatch(updateQuantity({ productId, quantity: newQuantity }));
  };

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId));
    toast.success('Removed from cart');
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error('Please login to checkout');
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="empty-cart">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-gray-400 mx-auto mb-4" />
          <h2 className="font-heading font-bold text-3xl text-gray-800 mb-4">
            Your cart is empty
          </h2>
          <Link to="/products" className="btn-primary" data-testid="shop-now-button">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" data-testid="cart-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-heading font-bold text-5xl text-gray-800 mb-12" data-testid="cart-title">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4" data-testid="cart-items">
            {items.map((item) => (
              <div
                key={item.id}
                className="glass-card rounded-2xl p-6 flex gap-6"
                data-testid={`cart-item-${item.id}`}
              >
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-xl"
                  data-testid="cart-item-image"
                />

                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-xl text-gray-800 mb-2" data-testid="cart-item-name">
                    {item.name}
                  </h3>
                  <p className="text-2xl font-bold text-primary mb-4" data-testid="cart-item-price">
                    ${item.price.toFixed(2)}
                  </p>

                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        className="p-2 rounded-full bg-white/50 hover:bg-white transition-colors"
                        data-testid="decrease-quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center font-semibold" data-testid="item-quantity">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        className="p-2 rounded-full bg-white/50 hover:bg-white transition-colors"
                        data-testid="increase-quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => handleRemove(item.id)}
                      className="p-2 rounded-full bg-red-100 hover:bg-red-200 text-red-600 transition-colors"
                      data-testid="remove-item"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm text-gray-600 mb-1">Subtotal</p>
                  <p className="text-2xl font-bold text-gray-800" data-testid="item-subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="glass-card rounded-2xl p-8 sticky top-24" data-testid="cart-summary">
              <h2 className="font-heading font-bold text-2xl text-gray-800 mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span data-testid="subtotal">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span data-testid="shipping">Free</span>
                </div>
                <div className="border-t border-gray-300/30 pt-4 flex justify-between">
                  <span className="font-bold text-gray-800 text-lg">Total</span>
                  <span className="font-bold text-primary text-2xl" data-testid="total">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="btn-primary w-full"
                data-testid="checkout-button"
              >
                Proceed to Checkout
              </button>

              <Link
                to="/products"
                className="btn-secondary w-full mt-4 block text-center"
                data-testid="continue-shopping"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}