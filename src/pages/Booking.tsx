import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { 
  Sparkles, 
  CalendarIcon, 
  Clock, 
  Home, 
  Building2, 
  Church, 
  Car, 
  Warehouse, 
  Zap,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useOrders } from '@/contexts/OrdersContext';

const serviceTypes = [
  { id: 'home', label: 'Home Cleaning', icon: Home },
  { id: 'office', label: 'Office/Company', icon: Building2 },
  { id: 'mosque', label: 'Mosque', icon: Church },
  { id: 'vehicle', label: 'Vehicle', icon: Car },
  { id: 'hall', label: 'Hall/Chalet', icon: Warehouse },
  { id: 'emergency', label: 'Emergency', icon: Zap },
];

const timeSlots = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
];

const servicePrices: Record<string, number> = {
  home: 149.99,
  office: 249.99,
  mosque: 299.99,
  vehicle: 79.99,
  hall: 399.99,
  emergency: 199.99,
};

const Booking = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { addBooking } = useOrders();
  
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('');
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: '',
  });

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/booking' } });
    }
  }, [isAuthenticated, navigate]);

  // Pre-fill form with user data
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
      }));
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const serviceLabel = serviceTypes.find(s => s.id === selectedService)?.label || selectedService;
    
    // Save the booking
    addBooking({
      userId: user!.id,
      userEmail: user!.email,
      userName: formData.name,
      service: serviceLabel,
      date: date ? format(date, 'PPP') : '',
      time,
      status: 'pending',
      paymentStatus: 'paid',
      price: servicePrices[selectedService] || 99.99,
    });
    
    setStep(4); // Show success
  };

  const canProceed = () => {
    if (step === 1) return selectedService !== '';
    if (step === 2) return date && time !== '';
    if (step === 3) return formData.name && formData.email && formData.phone && formData.address;
    return false;
  };

  if (!isAuthenticated) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-3xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Book Your Service</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Schedule Your Cleaning
            </h1>
            <p className="text-muted-foreground">
              Book in 3 simple steps and experience the magic of a spotless space.
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all",
                  step >= s 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted text-muted-foreground"
                )}>
                  {step > s ? <CheckCircle2 className="h-5 w-5" /> : s}
                </div>
                {s < 3 && (
                  <div className={cn(
                    "w-16 h-1 mx-2 rounded-full transition-all",
                    step > s ? "bg-primary" : "bg-muted"
                  )} />
                )}
              </div>
            ))}
          </div>

          {/* Step Content */}
          <div className="bg-card rounded-2xl shadow-large border border-border/50 p-8">
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="font-display text-xl font-semibold text-card-foreground">
                  Select Service Type
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {serviceTypes.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service.id)}
                      className={cn(
                        "p-4 rounded-xl border-2 transition-all duration-200 text-left",
                        selectedService === service.id
                          ? "border-primary bg-primary/5 shadow-glow"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <service.icon className={cn(
                        "h-8 w-8 mb-2",
                        selectedService === service.id ? "text-primary" : "text-muted-foreground"
                      )} />
                      <span className="font-medium text-sm text-card-foreground">
                        {service.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="font-display text-xl font-semibold text-card-foreground">
                  Choose Date & Time
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label>Select Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal h-12",
                            !date && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-3">
                    <Label>Select Time</Label>
                    <Select value={time} onValueChange={setTime}>
                      <SelectTrigger className="h-12">
                        <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                        <SelectValue placeholder="Choose time slot" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((slot) => (
                          <SelectItem key={slot} value={slot}>
                            {slot}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-display text-xl font-semibold text-card-foreground">
                  Contact Information
                </h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="h-12"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="h-12"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="h-12"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Service Address</Label>
                  <Input
                    id="address"
                    placeholder="Full address for the cleaning service"
                    value={formData.address}
                    onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                    className="h-12"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Special Instructions (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any specific requirements or access instructions..."
                    value={formData.notes}
                    onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    rows={3}
                  />
                </div>
              </form>
            )}

            {step === 4 && (
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center p-4 rounded-full bg-success/20 mb-6">
                  <CheckCircle2 className="h-12 w-12 text-success" />
                </div>
                <h2 className="font-display text-2xl font-bold text-card-foreground mb-4">
                  Booking Confirmed! ✨
                </h2>
                <p className="text-muted-foreground mb-6">
                  Thank you for choosing Cleaning Magic. We've sent a confirmation to your email.
                  Our team will contact you shortly.
                </p>
                <Button variant="hero" size="lg" onClick={() => setStep(1)}>
                  Book Another Service
                </Button>
              </div>
            )}

            {/* Navigation */}
            {step < 4 && (
              <div className="flex gap-4 mt-8 pt-6 border-t border-border">
                {step > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setStep(s => s - 1)}
                    className="flex-1"
                  >
                    Back
                  </Button>
                )}
                <Button
                  variant="hero"
                  onClick={() => step === 3 ? handleSubmit(new Event('submit') as any) : setStep(s => s + 1)}
                  disabled={!canProceed()}
                  className="flex-1"
                >
                  {step === 3 ? 'Confirm Booking' : 'Continue'}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Booking;
