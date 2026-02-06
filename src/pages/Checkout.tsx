import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { 
  CreditCard, 
  Truck, 
  Shield, 
  CheckCircle2, 
  ArrowLeft,
  Package,
  MapPin,
  Lock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useOrders } from '@/contexts/OrdersContext';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();
  const { addOrder } = useOrders();
  const cartItems: CartItem[] = location.state?.cart || [];

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/products' } });
    }
  }, [isAuthenticated, navigate]);
  
  const [step, setStep] = useState(1);
  const [shipping, setShipping] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
  });
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [payment, setPayment] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  // Pre-fill shipping with user data
  useEffect(() => {
    if (user) {
      setShipping(prev => ({
        ...prev,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      }));
    }
  }, [user]);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = shippingMethod === 'express' ? 9.99 : subtotal >= 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  if (!isAuthenticated) {
    return null; // Will redirect
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Save the order
      addOrder({
        userId: user!.id,
        userEmail: user!.email,
        userName: `${user!.firstName} ${user!.lastName}`,
        items: cartItems,
        total,
        status: 'pending',
        paymentStatus: 'paid',
        shippingAddress: {
          address: shipping.address,
          city: shipping.city,
          zipCode: shipping.zipCode,
          country: shipping.country,
        },
      });
      setStep(4);
    }
  };

  const canProceed = () => {
    if (step === 1) {
      return shipping.firstName && shipping.lastName && shipping.email && 
             shipping.phone && shipping.address && shipping.city && shipping.zipCode;
    }
    if (step === 2) return shippingMethod !== '';
    if (step === 3) {
      return payment.cardNumber && payment.cardName && payment.expiry && payment.cvv;
    }
    return false;
  };

  if (cartItems.length === 0 && step < 4) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16 px-4">
          <div className="container mx-auto max-w-2xl text-center py-16">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="font-display text-2xl font-bold mb-4">Your cart is empty</h1>
            <p className="text-muted-foreground mb-6">Add some products before checking out.</p>
            <Button variant="hero" onClick={() => navigate('/products')}>
              Browse Products
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          {step < 4 && (
            <Button 
              variant="ghost" 
              onClick={() => step > 1 ? setStep(step - 1) : navigate('/products')}
              className="mb-6"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {step > 1 ? 'Back' : 'Continue Shopping'}
            </Button>
          )}

          {/* Progress Steps */}
          {step < 4 && (
            <div className="flex items-center justify-center gap-4 mb-12">
              {[
                { num: 1, label: 'Shipping' },
                { num: 2, label: 'Delivery' },
                { num: 3, label: 'Payment' },
              ].map((s, idx) => (
                <div key={s.num} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all",
                      step >= s.num 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-muted text-muted-foreground"
                    )}>
                      {step > s.num ? <CheckCircle2 className="h-5 w-5" /> : s.num}
                    </div>
                    <span className={cn(
                      "text-xs mt-1",
                      step >= s.num ? "text-primary" : "text-muted-foreground"
                    )}>
                      {s.label}
                    </span>
                  </div>
                  {idx < 2 && (
                    <div className={cn(
                      "w-16 h-1 mx-2 rounded-full transition-all",
                      step > s.num ? "bg-primary" : "bg-muted"
                    )} />
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl shadow-large border border-border/50 p-6 md:p-8">
                {/* Step 1: Shipping Address */}
                {step === 1 && (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex items-center gap-3 mb-6">
                      <MapPin className="h-6 w-6 text-primary" />
                      <h2 className="font-display text-xl font-bold text-card-foreground">
                        Shipping Address
                      </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={shipping.firstName}
                          onChange={(e) => setShipping({ ...shipping, firstName: e.target.value })}
                          className="h-12"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={shipping.lastName}
                          onChange={(e) => setShipping({ ...shipping, lastName: e.target.value })}
                          className="h-12"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={shipping.email}
                          onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                          className="h-12"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={shipping.phone}
                          onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                          className="h-12"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Street Address</Label>
                      <Input
                        id="address"
                        value={shipping.address}
                        onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                        className="h-12"
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          value={shipping.city}
                          onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                          className="h-12"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state">State</Label>
                        <Input
                          id="state"
                          value={shipping.state}
                          onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="zipCode">ZIP Code</Label>
                        <Input
                          id="zipCode"
                          value={shipping.zipCode}
                          onChange={(e) => setShipping({ ...shipping, zipCode: e.target.value })}
                          className="h-12"
                          required
                        />
                      </div>
                    </div>
                  </form>
                )}

                {/* Step 2: Shipping Method */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-6">
                      <Truck className="h-6 w-6 text-primary" />
                      <h2 className="font-display text-xl font-bold text-card-foreground">
                        Delivery Method
                      </h2>
                    </div>

                    <RadioGroup value={shippingMethod} onValueChange={setShippingMethod} className="space-y-4">
                      <label className={cn(
                        "flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all",
                        shippingMethod === 'standard' 
                          ? "border-primary bg-primary/5" 
                          : "border-border hover:border-primary/50"
                      )}>
                        <div className="flex items-center gap-4">
                          <RadioGroupItem value="standard" id="standard" />
                          <div>
                            <p className="font-medium text-card-foreground">Standard Shipping</p>
                            <p className="text-sm text-muted-foreground">5-7 business days</p>
                          </div>
                        </div>
                        <span className="font-semibold text-card-foreground">
                          {subtotal >= 50 ? 'FREE' : '$5.99'}
                        </span>
                      </label>

                      <label className={cn(
                        "flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all",
                        shippingMethod === 'express' 
                          ? "border-primary bg-primary/5" 
                          : "border-border hover:border-primary/50"
                      )}>
                        <div className="flex items-center gap-4">
                          <RadioGroupItem value="express" id="express" />
                          <div>
                            <p className="font-medium text-card-foreground">Express Shipping</p>
                            <p className="text-sm text-muted-foreground">2-3 business days</p>
                          </div>
                        </div>
                        <span className="font-semibold text-card-foreground">$9.99</span>
                      </label>
                    </RadioGroup>

                    <div className="bg-muted/50 rounded-xl p-4 flex items-start gap-3">
                      <Shield className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium text-card-foreground text-sm">Secure Delivery</p>
                        <p className="text-sm text-muted-foreground">
                          All orders are insured and tracked. You'll receive updates via email.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Payment */}
                {step === 3 && (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex items-center gap-3 mb-6">
                      <CreditCard className="h-6 w-6 text-primary" />
                      <h2 className="font-display text-xl font-bold text-card-foreground">
                        Payment Details
                      </h2>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={payment.cardNumber}
                        onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })}
                        className="h-12"
                        maxLength={19}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cardName">Name on Card</Label>
                      <Input
                        id="cardName"
                        placeholder="John Doe"
                        value={payment.cardName}
                        onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                        className="h-12"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          value={payment.expiry}
                          onChange={(e) => setPayment({ ...payment, expiry: e.target.value })}
                          className="h-12"
                          maxLength={5}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          value={payment.cvv}
                          onChange={(e) => setPayment({ ...payment, cvv: e.target.value })}
                          className="h-12"
                          maxLength={4}
                          type="password"
                          required
                        />
                      </div>
                    </div>

                    <div className="bg-muted/50 rounded-xl p-4 flex items-start gap-3">
                      <Lock className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium text-card-foreground text-sm">Secure Payment</p>
                        <p className="text-sm text-muted-foreground">
                          Your payment information is encrypted and secure.
                        </p>
                      </div>
                    </div>
                  </form>
                )}

                {/* Step 4: Success */}
                {step === 4 && (
                  <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center p-4 rounded-full bg-success/20 mb-6">
                      <CheckCircle2 className="h-16 w-16 text-success" />
                    </div>
                    <h2 className="font-display text-3xl font-bold text-card-foreground mb-4">
                      Order Confirmed! 🎉
                    </h2>
                    <p className="text-muted-foreground mb-2">
                      Thank you for your purchase!
                    </p>
                    <p className="text-sm text-muted-foreground mb-8">
                      Order #CM{Date.now().toString().slice(-8)} • Confirmation sent to {shipping.email}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button variant="hero" size="lg" onClick={() => navigate('/')}>
                        Back to Home
                      </Button>
                      <Button variant="outline" size="lg" onClick={() => navigate('/products')}>
                        Continue Shopping
                      </Button>
                    </div>
                  </div>
                )}

                {/* Navigation Button */}
                {step < 4 && (
                  <div className="mt-8 pt-6 border-t border-border">
                    <Button
                      variant="hero"
                      size="lg"
                      className="w-full"
                      onClick={handleSubmit}
                      disabled={!canProceed()}
                    >
                      {step === 3 ? `Pay $${total.toFixed(2)}` : 'Continue'}
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Order Summary Sidebar */}
            {step < 4 && (
              <div className="lg:col-span-1">
                <div className="bg-card rounded-2xl shadow-large border border-border/50 p-6 sticky top-28">
                  <h3 className="font-display text-lg font-bold text-card-foreground mb-4">
                    Order Summary
                  </h3>

                  <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-14 h-14 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-card-foreground truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-medium text-sm text-card-foreground">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-4" />

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-card-foreground">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className={cn(
                        "text-card-foreground",
                        shippingCost === 0 && "text-success"
                      )}>
                        {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tax</span>
                      <span className="text-card-foreground">${tax.toFixed(2)}</span>
                    </div>
                  </div>

                  <Separator className="my-4" />

                  <div className="flex justify-between font-bold text-lg">
                    <span className="text-card-foreground">Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
