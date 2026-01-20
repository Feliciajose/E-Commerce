import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { ShoppingCart, User, LogOut, LayoutDashboard, Search } from 'lucide-react';

export const Navbar = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="navbar-glass sticky top-0 z-50" data-testid="main-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2" data-testid="logo-link">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary" />
            <span className="text-2xl font-heading font-bold text-primary tracking-tight">
              ShopHub
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/products"
              className="text-gray-700 hover:text-primary font-medium transition-colors"
              data-testid="products-link"
            >
              Products
            </Link>
            <Link
              to="/categories"
              className="text-gray-700 hover:text-primary font-medium transition-colors"
              data-testid="categories-link"
            >
              Categories
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative p-2 rounded-full hover:bg-white/50 transition-colors"
              data-testid="cart-link"
            >
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              {items.length > 0 && (
                <span
                  className="absolute -top-1 -right-1 bg-accent text-gray-800 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                  data-testid="cart-count"
                >
                  {items.length}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <>
                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="p-2 rounded-full hover:bg-white/50 transition-colors"
                    data-testid="admin-link"
                  >
                    <LayoutDashboard className="w-5 h-5 text-gray-700" />
                  </Link>
                )}
                <Link
                  to="/profile"
                  className="p-2 rounded-full hover:bg-white/50 transition-colors"
                  data-testid="profile-link"
                >
                  <User className="w-5 h-5 text-gray-700" />
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-full hover:bg-white/50 transition-colors"
                  data-testid="logout-button"
                >
                  <LogOut className="w-5 h-5 text-gray-700" />
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="btn-primary"
                data-testid="login-button"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;