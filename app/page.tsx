'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Zap, Shield, Clock, Users, ChevronDown, Star } from 'lucide-react';
import { Header } from '@/app/components/layout/Header';
import { Footer } from '@/app/components/layout/Footer';
import { FloatingButtons } from '@/app/components/layout/FloatingButtons';
import { Button } from '@/app/components/ui/Button';
import { Card } from '@/app/components/ui/Card';
import { supabase } from '@/lib/supabase';
import type { Service, Testimonial, FAQ } from '@/types';

export default function Home() {
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [faqs, setFAQs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);

      // Load services
      const { data: servicesData } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .limit(8);

      // Load testimonials
      const { data: testimonialsData } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_approved', true)
        .limit(6);

      // Load FAQs
      const { data: faqsData } = await supabase
        .from('faqs')
        .select('*')
        .eq('is_active', true)
        .order('order', { ascending: true });

      if (servicesData) setServices(servicesData);
      if (testimonialsData) setTestimonials(testimonialsData);
      if (faqsData) setFAQs(faqsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="section relative overflow-hidden">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-slide-in">
              <div className="inline-block mb-4">
                <span className="glass px-4 py-2 text-sm text-cyan-400 rounded-full">
                  🚀 Welcome to CYBER FORCE
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Digital Services{' '}
                <span className="gradient-text">Made Simple</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Fast • Secure • Professional Digital Services for all your NIN, BVN, CAC, and telecom needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/services">
                  <Button variant="primary" size="lg" icon={Zap}>
                    Explore Services
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="secondary" size="lg">
                    Get Started
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-12 grid grid-cols-3 gap-4">
                <div>
                  <p className="text-3xl font-bold gradient-text">10K+</p>
                  <p className="text-gray-400 text-sm">Satisfied Customers</p>
                </div>
                <div>
                  <p className="text-3xl font-bold gradient-text">24/7</p>
                  <p className="text-gray-400 text-sm">Available Support</p>
                </div>
                <div>
                  <p className="text-3xl font-bold gradient-text">100%</p>
                  <p className="text-gray-400 text-sm">Secure & Trusted</p>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative h-96 lg:h-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-2xl blur-3xl"></div>
              <div className="relative glass p-8 h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
                    <Zap size={48} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">CYBER FORCE</h3>
                  <p className="text-gray-300">Premium Digital Services Platform</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section bg-dark-900/30">
        <div className="container-main">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose CYBER FORCE?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              We deliver professional digital services with security and reliability at the core
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                title: 'Fast Processing',
                description: 'Quick turnaround time for all your service requests',
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'Secure & Safe',
                description: 'Industry-leading security standards for data protection',
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: '24/7 Support',
                description: 'Round-the-clock customer support and assistance',
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'Expert Team',
                description: 'Experienced professionals handling your requests',
              },
            ].map((item, index) => (
              <Card key={index} className="text-center hover:shadow-glow-lg transition-smooth">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400">
                    {item.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section">
        <div className="container-main">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Comprehensive digital services tailored to meet your needs
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin inline-block w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => (
                <Card key={service.id} className="card-interactive flex flex-col">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-semibold mb-2 text-white">{service.name}</h3>
                  <p className="text-gray-400 text-sm mb-4 flex-grow">{service.description}</p>
                  <div className="flex gap-2 pt-4 border-t border-white/10">
                    <Link href={`/services#${service.id}`} className="flex-1">
                      <Button variant="ghost" size="sm" className="w-full text-xs">
                        Learn More
                      </Button>
                    </Link>
                    <Link href="/signup" className="flex-1">
                      <Button variant="secondary" size="sm" className="w-full text-xs">
                        Request
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="primary" size="lg">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section className="section bg-dark-900/30">
          <div className="container-main">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Real testimonials from satisfied customers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.slice(0, 6).map((testimonial) => (
                <Card key={testimonial.id} className="flex flex-col">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}
                      />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 flex-grow italic">&quot;{testimonial.message}&quot;</p>
                  <div className="border-t border-white/10 pt-4">
                    <p className="font-semibold text-white text-sm">{testimonial.user_name}</p>
                    <p className="text-gray-400 text-xs">{testimonial.user_email}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs Section */}
      {faqs.length > 0 && (
        <section className="section">
          <div className="container-main">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Find answers to common questions
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq) => (
                <button
                  key={faq.id}
                  onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                  className="w-full text-left"
                >
                  <Card className="hover:border-cyan-500/50">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold text-white pr-6">{faq.question}</h3>
                      <ChevronDown
                        size={20}
                        className={`text-cyan-400 flex-shrink-0 transition-transform ${
                          expandedFAQ === faq.id ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                    {expandedFAQ === faq.id && (
                      <div className="mt-4 pt-4 border-t border-white/10 text-gray-300">
                        {faq.answer}
                      </div>
                    )}
                  </Card>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-y border-white/10">
        <div className="container-main text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers using CYBER FORCE for their digital service needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button variant="primary" size="lg" icon={Zap}>
                Create Account Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="secondary" size="lg">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </div>
  );
}
