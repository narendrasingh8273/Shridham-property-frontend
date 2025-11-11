import { Building2, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'wouter';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-card-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-6 w-6 text-primary" data-testid="icon-footer-logo" />
              <span className="text-xl font-bold text-foreground" data-testid="text-footer-brand">
                Shridham Property
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed" data-testid="text-footer-tagline">
              Your trusted partner in finding the perfect property. 
              We help you discover houses, villas, land, and commercial spaces 
              that match your dreams.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/">
                <a className="block text-muted-foreground hover:text-primary text-sm transition-colors" data-testid="link-footer-home">
                  Home
                </a>
              </Link>
              <Link href="/blog">
                <a className="block text-muted-foreground hover:text-primary text-sm transition-colors" data-testid="link-footer-blog">
                  Blog
                </a>
              </Link>
              <Link href="/about">
                <a className="block text-muted-foreground hover:text-primary text-sm transition-colors" data-testid="link-footer-about">
                  About Us
                </a>
              </Link>
              <Link href="/contact">
                <a className="block text-muted-foreground hover:text-primary text-sm transition-colors" data-testid="link-footer-contact">
                  Contact
                </a>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <p className="text-muted-foreground text-sm" data-testid="text-footer-address">
                  123 Property Plaza, MG Road<br />
                  Bangalore - 560001, India
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <a href="tel:+919876543210" className="text-muted-foreground hover:text-primary text-sm transition-colors" data-testid="link-footer-phone">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <a href="mailto:info@shridhamproperty.com" className="text-muted-foreground hover:text-primary text-sm transition-colors" data-testid="link-footer-email">
                  info@shridhamproperty.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-card-border text-center">
          <p className="text-muted-foreground text-sm" data-testid="text-footer-copyright">
            © 2025 Shridham Property. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
