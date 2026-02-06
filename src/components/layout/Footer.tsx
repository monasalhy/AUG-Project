import { Link } from 'react-router-dom';
import { Sparkles, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Sparkles className="h-8 w-8 text-accent" />
              <span className="font-display text-2xl font-bold">
                Cleaning<span className="text-primary">Magic</span>
              </span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed">
              Professional cleaning services that bring magic to your spaces. 
              From homes to offices, we make everything sparkle.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-background/10 hover:bg-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-background/10 hover:bg-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-background/10 hover:bg-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Our Services</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li><Link to="/services" className="hover:text-accent transition-colors">Home Cleaning</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Office Cleaning</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Deep Cleaning</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Mosque Cleaning</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Vehicle Cleaning</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li><Link to="/products" className="hover:text-accent transition-colors">Shop Products</Link></li>
              <li><Link to="/booking" className="hover:text-accent transition-colors">Book a Service</Link></li>
              <li><Link to="/login" className="hover:text-accent transition-colors">My Account</Link></li>
              <li><Link to="/" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Contact Us</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" />
                <span>hello@cleaningmagic.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-accent mt-1" />
                <span>123 Clean Street, Sparkle City, SC 12345</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/20 text-center text-sm text-background/50">
          <p>© 2024 Cleaning Magic. All rights reserved. Made with ✨ and care.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;