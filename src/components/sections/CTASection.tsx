import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, Phone } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 text-6xl">✨</div>
        <div className="absolute top-20 right-20 text-4xl">✨</div>
        <div className="absolute bottom-10 left-1/4 text-5xl">✨</div>
        <div className="absolute bottom-20 right-1/3 text-3xl">✨</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/20 text-primary-foreground mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Ready to Experience the Magic?</span>
          </div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Let's Make Your Space Sparkle Today
          </h2>

          <p className="text-lg text-primary-foreground/80 mb-8">
            Book your first cleaning and receive 20% off. Our team is ready to transform 
            your space into a pristine haven.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking">
              <Button variant="gold" size="xl">
                Book Now & Save 20%
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
            <a href="tel:+15551234567">
              <Button 
                size="xl" 
                className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30 border-2 border-primary-foreground/30"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call Us Now
              </Button>
            </a>
          </div>

          <p className="mt-6 text-sm text-primary-foreground/60">
            No commitment required • Free estimates • 100% satisfaction guaranteed
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;