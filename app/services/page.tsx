'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/app/components/layout/Header';
import { Footer } from '@/app/components/layout/Footer';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { supabase } from '@/lib/supabase';
import type { Service } from '@/types';

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadServices();
  }, []);

  async function loadServices() {
    try {
      setLoading(true);
      const { data } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (data) setServices(data);
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setLoading(false);
    }
  }

  const categories = ['all', 'NIN', 'BVN', 'Business', 'Telecom', 'Education', 'Communication'];

  const filteredServices = filter === 'all' 
    ? services 
    : services.filter(s => s.category === filter);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="section">
          <div className="container-main text-center">
            <h1 className="text-5xl font-bold mb-4">Our Services</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Comprehensive digital solutions for all your needs
            </p>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 bg-dark-900/30">
          <div className="container-main">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-6 py-2 rounded-lg transition-smooth ${
                    filter === category
                      ? 'bg-cyan-500 text-white'
                      : 'bg-dark-800 text-gray-300 hover:bg-dark-700'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section">
          <div className="container-main">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin inline-block w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredServices.map(service => (
                  <Card key={service.id} className="card-interactive flex flex-col" id={service.id}>
                    <div className="text-6xl mb-4">{service.icon}</div>
                    <h3 className="text-2xl font-bold mb-2 text-white">{service.name}</h3>
                    <p className="text-gray-400 mb-6 flex-grow">{service.description}</p>
                    {service.price && (
                      <p className="text-cyan-400 font-semibold mb-4">₦{service.price.toLocaleString()}</p>
                    )}
                    <div className="flex gap-3 pt-4 border-t border-white/10">
                      <Button variant="secondary" size="sm" className="flex-1">
                        Learn More
                      </Button>
                      <Link href="/signup" className="flex-1">
                        <Button variant="primary" size="sm" className="w-full">
                          Request Now
                        </Button>
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
