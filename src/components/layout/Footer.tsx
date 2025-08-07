import { Link } from "react-router-dom";
import { Zap, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-forest-green text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-bright-green">
                <Zap className="h-5 w-5 text-forest-green" />
              </div>
              <span className="text-xl font-bold">Solaris Pulse</span>
            </div>
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              Leading the UK towards a sustainable future with innovative renewable energy solutions. 
              From solar panels to EV charging and battery storage, we're your trusted partner in achieving Net Zero.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-primary-foreground/60 hover:text-bright-green transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-bright-green transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-bright-green transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-bright-green transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-primary-foreground/80 hover:text-bright-green transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-primary-foreground/80 hover:text-bright-green transition-colors">Services</Link></li>
              <li><Link to="/projects" className="text-primary-foreground/80 hover:text-bright-green transition-colors">Projects</Link></li>
              <li><Link to="/resources" className="text-primary-foreground/80 hover:text-bright-green transition-colors">Resources</Link></li>
              <li><Link to="/contact" className="text-primary-foreground/80 hover:text-bright-green transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-bright-green" />
                <span className="text-primary-foreground/80">0800 123 4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-bright-green" />
                <span className="text-primary-foreground/80">info@solarispulse.co.uk</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-bright-green mt-1" />
                <span className="text-primary-foreground/80">
                  123 Renewable Way<br />
                  Manchester, M1 2AB<br />
                  United Kingdom
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © 2024 Solaris Pulse. All rights reserved. Helping the UK achieve Net Zero.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;