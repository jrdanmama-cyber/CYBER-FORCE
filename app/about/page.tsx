'use client';

import { Header } from '@/app/components/layout/Header';
import { Footer } from '@/app/components/layout/Footer';
import { Card } from '@/app/components/ui/Card';
import { Zap, Shield, Clock, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="section">
          <div className="container-main text-center">
            <h1 className="text-5xl font-bold mb-4">About CYBER FORCE</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Fast • Secure • Professional Digital Services
            </p>
          </div>
        </section>

        {/* Mission Vision */}
        <section className="section bg-dark-900/30">
          <div className="container-main">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <Card className="text-center">
                <h2 className="text-2xl font-bold mb-4 gradient-text">Our Mission</h2>
                <p className="text-gray-300 leading-relaxed">
                  To provide fast, secure, and professional digital services that empower individuals and businesses to achieve their goals. We are committed to delivering excellence in every transaction.
                </p>
              </Card>
              <Card className="text-center">
                <h2 className="text-2xl font-bold mb-4 gradient-text">Our Vision</h2>
                <p className="text-gray-300 leading-relaxed">
                  To become the most trusted digital services provider in Nigeria by offering innovative solutions with uncompromising security and customer satisfaction.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="section">
          <div className="container-main">
            <h2 className="text-4xl font-bold mb-12 text-center">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Zap,
                  title: 'Speed',
                  description: 'Fast processing and quick turnaround times for all services',
                },
                {
                  icon: Shield,
                  title: 'Security',
                  description: 'Industry-leading security standards to protect your data',
                },
                {
                  icon: Users,
                  title: 'Trust',
                  description: 'Honest and transparent dealings with every customer',
                },
                {
                  icon: Clock,
                  title: 'Reliability',
                  description: '24/7 support and consistent service quality',
                },
              ].map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} className="flex flex-col items-center text-center">
                    <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400 mb-4">
                      <Icon size={32} />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-white">{value.title}</h3>
                    <p className="text-gray-400 text-sm">{value.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section bg-dark-900/30">
          <div className="container-main max-w-3xl">
            <h2 className="text-4xl font-bold mb-12 text-center">Why Choose CYBER FORCE?</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Verified Expertise</h3>
                  <p className="text-gray-400">
                    Our team consists of experienced professionals with deep knowledge of digital services and government regulations.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Transparent Pricing</h3>
                  <p className="text-gray-400">
                    No hidden charges. Our pricing is clear, competitive, and tailored to meet your specific needs.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Customer Support</h3>
                  <p className="text-gray-400">
                    Available 24/7 through multiple channels to answer your questions and resolve issues promptly.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">
                    4
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Secure Platform</h3>
                  <p className="text-gray-400">
                    State-of-the-art encryption and security measures to protect your personal and financial information.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="section">
          <div className="container-main text-center">
            <h2 className="text-4xl font-bold mb-8">Our Dedicated Team</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
              A passionate group of professionals committed to delivering excellence and building lasting relationships with our clients.
            </p>
            <Card className="p-12 text-center">
              <p className="text-gray-300 mb-4">
                Headquartered in Numan, Adamawa State, we serve clients across Nigeria with pride and dedication.
              </p>
              <p className="text-cyan-400 font-semibold">
                Join thousands of satisfied customers trusting CYBER FORCE for their digital service needs.
              </p>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
