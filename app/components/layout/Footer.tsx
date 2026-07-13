'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-dark-900/50 backdrop-blur-xl">
      <div className="container-main px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">CF</span>
              </div>
              <h3 className="text-lg font-bold gradient-text">CYBER FORCE</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Fast • Secure • Professional Digital Services
            </p>
            <div className="flex space-x-3">
              <a href="#" className="p-2 hover:bg-cyan-500/20 rounded-lg transition-smooth">
                <Facebook size={18} className="text-cyan-400" />
              </a>
              <a href="#" className="p-2 hover:bg-cyan-500/20 rounded-lg transition-smooth">
                <Twitter size={18} className="text-cyan-400" />
              </a>
              <a href="#" className="p-2 hover:bg-cyan-500/20 rounded-lg transition-smooth">
                <Linkedin size={18} className="text-cyan-400" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className="text-gray-400 hover:text-cyan-400 text-sm transition-smooth">
                  NIN Services
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-cyan-400 text-sm transition-smooth">
                  BVN Services
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-cyan-400 text-sm transition-smooth">
                  CAC Registration
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-cyan-400 text-sm transition-smooth">
                  Telecom Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-cyan-400 text-sm transition-smooth">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-cyan-400 text-sm transition-smooth">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-gray-400 hover:text-cyan-400 text-sm transition-smooth">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-cyan-400 text-sm transition-smooth">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone size={18} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-sm">09165262509</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-sm">ask4cyberforce@gmail.com</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-400 text-sm">Numan, Adamawa State, Nigeria</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} CYBER FORCE. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-4 md:mt-0">
              Made with ❤️ by CYBER FORCE Team
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
