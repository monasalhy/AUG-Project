import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Star, ArrowRight, Sparkles } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'All-Purpose Cleaner Pro',
    description: 'Professional-grade multi-surface cleaner',
    price: 24.99,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&h=400&fit=crop',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Microfiber Cloth Set',
    description: 'Ultra-soft premium cleaning cloths (12 pack)',
    price: 19.99,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop',
    badge: null,
  },
  {
    id: 3,
    name: 'Floor Polish Premium',
    description: 'Long-lasting shine for all floor types',
    price: 34.99,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&h=400&fit=crop',
    badge: 'New',
  },
  {
    id: 4,
    name: 'Deep Stain Remover',
    description: 'Powerful formula for stubborn stains',
    price: 29.99,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
    badge: null,
  },
];

const ProductsPreview = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent mb-4">
              <ShoppingCart className="h-4 w-4" />
              <span className="text-sm font-medium">Shop Products</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              Professional Cleaning Products
            </h2>
            <p className="text-muted-foreground">
              The same products our experts use, now available for you.
            </p>
          </div>
          <Link to="/products">
            <Button variant="outline" size="lg">
              View All Products
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-large transition-all duration-300 hover-lift border border-border/50"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {product.badge && (
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center gap-1 mb-2">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="text-sm font-medium text-foreground">{product.rating}</span>
                </div>
                <h3 className="font-semibold text-card-foreground mb-1">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">
                    ${product.price}
                  </span>
                  <Button size="sm" variant="default">
                    <ShoppingCart className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsPreview;