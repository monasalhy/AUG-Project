import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  X, 
  Star, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Truck, 
  Shield, 
  RotateCcw,
  Check
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  badge: string | null;
}

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

const ProductDetailModal = ({ product, onClose, onAddToCart }: ProductDetailModalProps) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const features = [
    { icon: Truck, text: 'Free shipping over $50' },
    { icon: Shield, text: '100% Quality Guaranteed' },
    { icon: RotateCcw, text: '30-day easy returns' },
  ];

  const specifications = [
    { label: 'Category', value: product.category.charAt(0).toUpperCase() + product.category.slice(1) },
    { label: 'Rating', value: `${product.rating} / 5.0` },
    { label: 'Reviews', value: `${product.reviews} reviews` },
    { label: 'Stock', value: 'In Stock' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-card rounded-2xl shadow-large max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 hover:bg-muted rounded-full transition-colors bg-card/80 backdrop-blur-sm"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-2 gap-0">
          {/* Image Section */}
          <div className="relative aspect-square md:aspect-auto md:min-h-[500px]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover md:rounded-l-2xl"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium">
                {product.badge}
              </span>
            )}
          </div>

          {/* Details Section */}
          <div className="p-6 md:p-8 flex flex-col">
            {/* Rating */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={cn(
                      "h-4 w-4",
                      i < Math.floor(product.rating) 
                        ? "fill-accent text-accent" 
                        : "text-muted-foreground"
                    )} 
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-foreground">{product.rating}</span>
              <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
            </div>

            {/* Title & Price */}
            <h2 className="font-display text-2xl md:text-3xl font-bold text-card-foreground mb-2">
              {product.name}
            </h2>
            <p className="text-3xl font-bold text-primary mb-4">
              ${product.price.toFixed(2)}
            </p>

            {/* Description */}
            <p className="text-muted-foreground mb-6 leading-relaxed">
              {product.description}. This professional-grade product is designed for maximum 
              efficiency and long-lasting results. Perfect for both residential and commercial use.
            </p>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium text-card-foreground">Quantity:</span>
              <div className="flex items-center gap-3 bg-muted rounded-lg p-1">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-2 hover:bg-background rounded transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-semibold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-2 hover:bg-background rounded transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <span className="text-sm text-muted-foreground">
                Total: <span className="font-semibold text-primary">${(product.price * quantity).toFixed(2)}</span>
              </span>
            </div>

            {/* Add to Cart Button */}
            <Button 
              variant="hero" 
              size="xl" 
              className="w-full mb-6"
              onClick={handleAddToCart}
            >
              {added ? (
                <>
                  <Check className="h-5 w-5 mr-2" />
                  Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </>
              )}
            </Button>

            {/* Features */}
            <div className="grid grid-cols-1 gap-3 mb-6">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <feature.icon className="h-4 w-4 text-primary" />
                  {feature.text}
                </div>
              ))}
            </div>

            {/* Specifications */}
            <div className="border-t border-border pt-4 mt-auto">
              <h3 className="font-semibold text-card-foreground mb-3">Specifications</h3>
              <div className="grid grid-cols-2 gap-2">
                {specifications.map((spec, idx) => (
                  <div key={idx} className="text-sm">
                    <span className="text-muted-foreground">{spec.label}:</span>{' '}
                    <span className="font-medium text-card-foreground">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
