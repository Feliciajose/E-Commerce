import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="glass-card mt-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-heading font-bold text-lg text-primary mb-4">
              ShopHub
            </h3>
            <p className="text-gray-600 text-sm">
              Your one-stop shop for amazing products at great prices.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-gray-800 mb-4">
              Shop
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-gray-600 hover:text-primary text-sm transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-gray-600 hover:text-primary text-sm transition-colors">
                  Categories
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-gray-800 mb-4">
              Account
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/profile" className="text-gray-600 hover:text-primary text-sm transition-colors">
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/orders" className="text-gray-600 hover:text-primary text-sm transition-colors">
                  Order History
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-gray-800 mb-4">
              Support
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-600 hover:text-primary text-sm transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-primary text-sm transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-300/30 mt-8 pt-8 text-center">
          <p className="text-gray-600 text-sm">
            © 2024 ShopHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;