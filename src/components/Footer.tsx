import React from 'react';
import { Mail, Phone, MapPin, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-20 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-8">
              <div className="w-8 h-8 border border-white/30 mr-4"></div>
              <span className="text-xl font-mono font-light text-white tracking-wider uppercase">WEBCRAFT</span>
            </div>
            <p className="text-white/60 mb-8 font-mono text-sm leading-relaxed">
              We build high-converting websites that help businesses grow online. Professional, fast, results-driven.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-mono font-medium mb-8 text-sm tracking-widest uppercase">SERVICES</h4>
            <ul className="space-y-4">
              {[
                'CUSTOM DEVELOPMENT',
                'MOBILE-FIRST DESIGN',
                'SEO OPTIMIZATION',
                'E-COMMERCE SOLUTIONS',
                'WEBSITE MAINTENANCE'
              ].map((service, index) => (
                <li key={index}>
                  <a href="#" className="text-white/60 hover:text-white transition-colors font-mono text-xs tracking-widest uppercase">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-mono font-medium mb-8 text-sm tracking-widest uppercase">COMPANY</h4>
            <ul className="space-y-4">
              {[
                'ABOUT US',
                'OUR PROCESS',
                'CASE STUDIES',
                'CAREERS',
                'BLOG'
              ].map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-white/60 hover:text-white transition-colors font-mono text-xs tracking-widest uppercase">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-mono font-medium mb-8 text-sm tracking-widest uppercase">CONTACT</h4>
            <div className="space-y-6">
              <div className="flex items-center text-white/60 font-mono text-xs">
                <Mail className="w-4 h-4 mr-4 flex-shrink-0" />
                <span>HELLO@WEBCRAFT.AGENCY</span>
              </div>
              <div className="flex items-center text-white/60 font-mono text-xs">
                <Phone className="w-4 h-4 mr-4 flex-shrink-0" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-start text-white/60 font-mono text-xs">
                <MapPin className="w-4 h-4 mr-4 flex-shrink-0 mt-0.5" />
                <span>123 INNOVATION DRIVE<br />TECH CITY, TC 12345</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
          <div className="text-white/40 mb-4 md:mb-0 font-mono text-xs tracking-widest uppercase">
            © 2025 WEBCRAFT AGENCY. ALL RIGHTS RESERVED.
          </div>
          <div className="flex space-x-8 text-xs font-mono tracking-widest uppercase">
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              PRIVACY POLICY
            </a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              TERMS OF SERVICE
            </a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">
              COOKIES
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;