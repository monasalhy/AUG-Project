import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sparkles, Star, Clock, Shield } from 'lucide-react';
import heroImage from '@/assets/hero-cleaning.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Professional cleaning service"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent mb-6 animate-fade-in-up">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Trusted by 10,000+ Happy Customers</span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Experience the{' '}
            <span className="gradient-text sparkle">Magic</span>{' '}
            of Professional Cleaning
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Transform your spaces with our expert cleaning services. 
            From homes to offices, mosques to vehicles — we bring sparkle to every corner.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/booking">
              <Button variant="hero" size="xl">
                <Sparkles className="h-5 w-5 mr-2" />
                Book a Cleaning
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="outline-light" size="xl">
                Explore Services
              </Button>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10">
                <Star className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">4.9/5</p>
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Same Day</p>
                <p className="text-xs text-muted-foreground">Service</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">100%</p>
                <p className="text-xs text-muted-foreground">Insured</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;