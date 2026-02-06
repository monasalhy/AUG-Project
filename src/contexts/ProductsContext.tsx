import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Product {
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

interface ProductsContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
}

const PRODUCTS_STORAGE_KEY = 'cleaning_magic_products';

const defaultProducts: Product[] = [
  {
    id: 1,
    name: 'All-Purpose Cleaner Pro',
    description: 'Professional-grade multi-surface cleaner for all surfaces',
    price: 24.99,
    rating: 4.8,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&h=400&fit=crop',
    category: 'cleaners',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Microfiber Cloth Set',
    description: 'Ultra-soft premium cleaning cloths (12 pack)',
    price: 19.99,
    rating: 4.9,
    reviews: 189,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop',
    category: 'tools',
    badge: null,
  },
  {
    id: 3,
    name: 'Floor Polish Premium',
    description: 'Long-lasting shine for all floor types',
    price: 34.99,
    rating: 4.7,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&h=400&fit=crop',
    category: 'cleaners',
    badge: 'New',
  },
  {
    id: 4,
    name: 'Deep Stain Remover',
    description: 'Powerful formula for stubborn stains',
    price: 29.99,
    rating: 4.8,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
    category: 'cleaners',
    badge: null,
  },
  {
    id: 5,
    name: 'Professional Mop System',
    description: 'Industrial-grade mop with 360° rotation',
    price: 79.99,
    rating: 4.9,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    category: 'professional',
    badge: 'Pro',
  },
  {
    id: 6,
    name: 'Glass Cleaner Spray',
    description: 'Streak-free formula for windows and mirrors',
    price: 14.99,
    rating: 4.6,
    reviews: 423,
    image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&h=400&fit=crop',
    category: 'cleaners',
    badge: null,
  },
  {
    id: 7,
    name: 'Scrub Brush Set',
    description: 'Heavy-duty brushes for deep cleaning (5 pack)',
    price: 22.99,
    rating: 4.7,
    reviews: 178,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop',
    category: 'tools',
    badge: null,
  },
  {
    id: 8,
    name: 'Eco-Friendly Bundle',
    description: 'Complete eco-conscious cleaning kit',
    price: 59.99,
    rating: 4.8,
    reviews: 267,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
    category: 'accessories',
    badge: 'Eco',
  },
];

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

export const ProductsProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const stored = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultProducts;
  });

  useEffect(() => {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newId = Math.max(...products.map(p => p.id), 0) + 1;
    setProducts(prev => [...prev, { ...product, id: newId }]);
  };

  const updateProduct = (id: number, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteProduct = (id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <ProductsContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductsProvider');
  }
  return context;
};
