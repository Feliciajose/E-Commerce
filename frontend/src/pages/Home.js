import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import { useSelector } from 'react-redux';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        api.get('/products?featured=true&limit=8'),
        api.get('/categories')
      ]);
      setFeaturedProducts(productsRes.data);
      setCategories(categoriesRes.data);

      if (isAuthenticated && user) {
        const recsRes = await api.get(`/recommendations/${user.id}?limit=8`);
        setRecommendations(recsRes.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <div className="min-h-screen" data-testid="home-page">
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden" data-testid="hero-section">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/7318905/pexels-photo-7318905.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/60 z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl text-gray-800 mb-6 tracking-tight" data-testid="hero-title">
            Discover Amazing
            <br />
            <span className="text-primary">Products</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto" data-testid="hero-subtitle">
            Shop the latest trends with our curated collection of premium products
          </p>
          <Link
            to="/products"
            className="btn-primary inline-flex items-center space-x-2"
            data-testid="hero-cta"
          >
            <span>Shop Now</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" data-testid="categories-section">
        <h2 className="font-heading font-bold text-4xl text-gray-800 mb-12 text-center">
          Shop by Category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.slice(0, 4).map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="glass-card p-8 rounded-3xl hover:border-primary/30 transition-all group"
              data-testid={`category-card-${category.id}`}
            >
              {category.image_url && (
                <div className="aspect-square mb-4 rounded-2xl overflow-hidden">
                  <img
                    src={category.image_url}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              )}
              <h3 className="font-heading font-semibold text-xl text-gray-800 mb-2" data-testid="category-name">
                {category.name}
              </h3>
              <p className="text-gray-600 text-sm" data-testid="category-description">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" data-testid="featured-section">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-heading font-bold text-4xl text-gray-800">
              Featured Products
            </h2>
            <Link
              to="/products"
              className="text-primary hover:text-primary/80 font-medium inline-flex items-center space-x-2"
              data-testid="view-all-link"
            >
              <span>View All</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {isAuthenticated && recommendations.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" data-testid="recommendations-section">
          <div className="flex items-center space-x-2 mb-12">
            <Sparkles className="w-8 h-8 text-accent" />
            <h2 className="font-heading font-bold text-4xl text-gray-800">
              Recommended for You
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {recommendations.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}