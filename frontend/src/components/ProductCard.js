import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';
import { ShoppingCart, Star } from 'lucide-react';
import { toast } from 'sonner';

export const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart(product));
    toast.success('Added to cart!');
  };

  return (
    <Link
      to={`/products/${product.id}`}
      className="product-card group"
      data-testid={`product-card-${product.id}`}
    >
      <div className="aspect-square overflow-hidden">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          data-testid="product-image"
        />
      </div>

      <div className="p-6">
        <h3
          className="font-heading font-semibold text-lg text-gray-800 mb-2 line-clamp-2"
          data-testid="product-name"
        >
          {product.name}
        </h3>

        <div className="flex items-center space-x-2 mb-3">
          <div className="flex items-center">
            <Star className="w-4 h-4 fill-accent text-accent" />
            <span className="text-sm text-gray-600 ml-1" data-testid="product-rating">
              {product.rating || 0}
            </span>
          </div>
          <span className="text-sm text-gray-500" data-testid="product-reviews">
            ({product.reviews_count || 0} reviews)
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span
            className="text-2xl font-bold text-primary"
            data-testid="product-price"
          >
            ${product.price.toFixed(2)}
          </span>

          <button
            onClick={handleAddToCart}
            className="p-3 rounded-full bg-accent hover:bg-accent/80 text-gray-800 transition-all hover:scale-110"
            data-testid="add-to-cart-button"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>

        {product.stock <= 5 && product.stock > 0 && (
          <p className="text-sm text-red-600 mt-2" data-testid="low-stock-warning">
            Only {product.stock} left!
          </p>
        )}
        {product.stock === 0 && (
          <p className="text-sm text-red-600 mt-2" data-testid="out-of-stock">
            Out of stock
          </p>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;