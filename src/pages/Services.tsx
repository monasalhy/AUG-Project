import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { 
  Home, 
  Building2, 
  Church, 
  Car, 
  Warehouse, 
  PartyPopper,
  Sparkles,
  ArrowRight,
  Star,
  Clock,
  Shield,
  CheckCircle2,
  Zap
} from 'lucide-react';

const services = [
  {
    id: 'home',
    icon: Home,
    title: 'Home Cleaning',
    description: 'Complete residential cleaning services tailored to your home\'s unique needs. From deep cleaning to regular maintenance.',
    features: ['Kitchen & bathroom sanitization', 'Floor cleaning & polishing', 'Furniture dusting', 'Window cleaning'],
    price: 'From $99',
    popular: true,
  },
  {
    id: 'office',
    icon: Building2,
    title: 'Office & Company Cleaning',
    description: 'Professional workspace cleaning to maintain a productive and healthy environment for your team.',
    features: ['Desk & workstation sanitization', 'Common area cleaning', 'Restroom maintenance', 'Trash removal'],
    price: 'Custom quote',
    popular: false,
  },
  {
    id: 'mosque',
    icon: Church,
    title: 'Mosque Cleaning',
    description: 'Respectful and thorough cleaning services for places of worship, maintaining sanctity and cleanliness.',
    features: ['Prayer hall deep cleaning', 'Carpet shampooing', 'Ablution area sanitization', 'Regular maintenance'],
    price: 'From $199',
    popular: false,
  },
  {
    id: 'vehicle',
    icon: Car,
    title: 'Vehicle Cleaning',
    description: 'Interior and exterior detailing to keep your vehicles sparkling clean and well-maintained.',
    features: ['Interior vacuuming', 'Leather treatment', 'Exterior wash & wax', 'Engine bay cleaning'],
    price: 'From $49',
    popular: false,
  },
  {
    id: 'hall',
    icon: Warehouse,
    title: 'Halls & Chalets',
    description: 'Event space cleaning before and after your special occasions for a pristine venue.',
    features: ['Pre-event preparation', 'Post-event cleanup', 'Deep cleaning service', 'Same-day availability'],
    price: 'From $299',
    popular: false,
  },
  {
    id: 'emergency',
    icon: Zap,
    title: 'Emergency Cleaning',
    description: 'Rapid response cleaning for urgent situations like floods, events, or unexpected messes.',
    features: ['24/7 availability', '2-hour response time', 'Disaster recovery', 'Biohazard cleaning'],
    price: 'From $149',
    popular: true,
  },
];

const specializedServices = [
  {
    title: 'Deep Stain Removal',
    description: 'Specialized treatment for stubborn stains on all fabric types and surfaces.',
  },
  {
    title: 'Restoration Cleaning',
    description: 'Revive old spaces and valuable items while preserving their authenticity.',
  },
  {
    title: 'Surface Polishing',
    description: 'Professional polishing and waxing for various surfaces, especially in humid areas.',
  },
  {
    title: 'Post-Construction',
    description: 'Thorough cleaning after renovation or construction work.',
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="px-4 pb-16">
          <div className="container mx-auto text-center max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Our Services</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Professional Cleaning for{' '}
              <span className="gradient-text">Every Space</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              From homes to commercial spaces, we offer comprehensive cleaning solutions 
              tailored to meet your specific needs. Experience the magic of a spotless environment.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Star className="h-5 w-5 text-accent fill-accent" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-5 w-5 text-primary" />
                <span>Same-Day Service</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-5 w-5 text-success" />
                <span>100% Insured</span>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="px-4 py-16 bg-secondary/30">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="relative bg-card rounded-2xl p-6 shadow-soft hover:shadow-large transition-all duration-300 hover-lift border border-border/50"
                >
                  {service.popular && (
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                      Popular
                    </span>
                  )}
                  
                  <div className="inline-flex p-4 rounded-xl bg-primary/10 text-primary mb-4">
                    <service.icon className="h-8 w-8" />
                  </div>
                  
                  <h3 className="font-display text-xl font-semibold text-card-foreground mb-2">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-success" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-lg font-bold text-primary">{service.price}</span>
                    <Link to="/booking">
                      <Button size="sm">
                        Book Now
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Specialized Services */}
        <section className="px-4 py-16">
          <div className="container mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                Specialized Services
              </h2>
              <p className="text-muted-foreground">
                Beyond our regular offerings, we provide specialized cleaning solutions 
                for unique requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {specializedServices.map((service, idx) => (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border/50"
                >
                  <h4 className="font-semibold text-foreground mb-2">{service.title}</h4>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-16">
          <div className="container mx-auto">
            <div className="bg-primary rounded-3xl p-8 md:p-12 text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-primary-foreground/80 mb-6 max-w-xl mx-auto">
                Book your first cleaning service today and experience the Cleaning Magic difference.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/booking">
                  <Button variant="gold" size="lg">
                    Book a Service
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
                <a href="tel:+15551234567">
                  <Button 
                    size="lg"
                    className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30"
                  >
                    Get a Free Quote
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;