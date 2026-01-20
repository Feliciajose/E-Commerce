import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { User, Mail, ShoppingBag, Settings } from 'lucide-react';

export default function Profile() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen" data-testid="profile-page">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-heading font-bold text-5xl text-gray-800 mb-12" data-testid="profile-title">
          My Profile
        </h1>

        <div className="glass-card rounded-2xl p-8 mb-8">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-2xl text-gray-800" data-testid="user-name">
                {user?.name}
              </h2>
              <p className="text-gray-600" data-testid="user-role">
                {user?.role === 'admin' ? 'Administrator' : 'Customer'}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-gray-700">
              <Mail className="w-5 h-5" />
              <span data-testid="user-email">{user?.email}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/orders"
            className="glass-card rounded-2xl p-8 hover:border-primary/30 transition-all group"
            data-testid="orders-link"
          >
            <ShoppingBag className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-heading font-semibold text-xl text-gray-800 mb-2">
              My Orders
            </h3>
            <p className="text-gray-600 text-sm">
              View your order history and track shipments
            </p>
          </Link>

          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className="glass-card rounded-2xl p-8 hover:border-primary/30 transition-all group"
              data-testid="admin-dashboard-link"
            >
              <Settings className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-heading font-semibold text-xl text-gray-800 mb-2">
                Admin Dashboard
              </h3>
              <p className="text-gray-600 text-sm">
                Manage products, orders, and users
              </p>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}