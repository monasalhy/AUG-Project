import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Home, 
  Building2, 
  Church, 
  Car, 
  Warehouse, 
  PartyPopper,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Home Cleaning',
    description: 'Complete residential cleaning services tailored to your home\'s unique needs.',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Building2,
    title: 'Office & Companies',
    description: 'Professional workspace cleaning for a productive and healthy environment.',
    color: 'bg-accent/20 text-accent',
  },
  {
    icon: Church,
    title: 'Mosque Cleaning',
    description: 'Respectful and thorough cleaning services for places of worship.',
    color: 'bg-success/10 text-success',
  },
  {
    icon: Car,
    title: 'Vehicle Cleaning',
    description: 'Interior and exterior detailing to keep your vehicles sparkling clean.',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Warehouse,
    title: 'Halls & Chalets',
    description: 'Event space cleaning for before and after your special occasions.',
    color: 'bg-accent/20 text-accent',
  },
  {
    icon: PartyPopper,
    title: 'Special Events',
    description: 'Emergency and post-event cleaning with rapid response times.',
    color: 'bg-success/10 text-success',
  },
];

const ServicesSection = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Our Services</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Cleaning Solutions for Every Space
          </h2>
          <p className="text-muted-foreground">
            From residential to commercial, we offer comprehensive cleaning services 
            tailored to meet your specific requirements.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-6 shadow-soft hover:shadow-large transition-all duration-300 hover-lift border border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`inline-flex p-4 rounded-xl ${service.color} mb-4 group-hover:scale-110 transition-transform`}>
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-semibold text-card-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {service.description}
              </p>
              <Link 
                to="/booking" 
                className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                Book Now
                <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/services">
            <Button variant="hero" size="lg">
              View All Services
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;