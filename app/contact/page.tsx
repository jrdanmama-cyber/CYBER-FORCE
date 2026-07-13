'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Send } from 'lucide-react';
import { Header } from '@/app/components/layout/Header';
import { Footer } from '@/app/components/layout/Footer';
import { Button } from '@/app/components/ui/Button';
import { Card } from '@/app/components/ui/Card';
import { Input, Textarea } from '@/app/components/ui/Input';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);
      const { error } = await supabase.from('contact_messages').insert([
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          status: 'new',
        },
      ]);

      if (error) {
        toast.error('Failed to send message');
      } else {
        toast.success('Message sent successfully! We will respond soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (error) {
      toast.error('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="section">
          <div className="container-main text-center">
            <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Get in touch with our team. We're here to help!
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section">
          <div className="container-main">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              {/* Contact Info Cards */}
              <Card className="flex flex-col items-center text-center">
                <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400 mb-4">
                  <Phone size={32} />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">Phone</h3>
                <p className="text-gray-400">09165262509</p>
              </Card>

              <Card className="flex flex-col items-center text-center">
                <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400 mb-4">
                  <Mail size={32} />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">Email</h3>
                <p className="text-gray-400">ask4cyberforce@gmail.com</p>
              </Card>

              <Card className="flex flex-col items-center text-center">
                <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400 mb-4">
                  <MapPin size={32} />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">Location</h3>
                <p className="text-gray-400">Numan, Adamawa State, Nigeria</p>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="max-w-2xl mx-auto">
              <Card className="card-interactive">
                <h2 className="text-2xl font-bold mb-6 text-white flex items-center">
                  <MessageSquare size={24} className="mr-3 text-cyan-400" />
                  Send us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Full Name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      error={errors.name}
                      placeholder="John Doe"
                      required
                    />

                    <Input
                      label="Email Address"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      error={errors.email}
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                  <Input
                    label="Subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    error={errors.subject}
                    placeholder="How can we help?"
                    required
                  />

                  <Textarea
                    label="Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    error={errors.message}
                    placeholder="Tell us more about your inquiry..."
                    rows={6}
                    required
                  />

                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    loading={loading}
                    type="submit"
                    icon={<Send size={20} />}
                  >
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </section>

        {/* Business Hours Section */}
        <section className="section bg-dark-900/30">
          <div className="container-main max-w-2xl">
            <Card className="text-center">
              <h2 className="text-2xl font-bold mb-6 text-white">Business Hours</h2>
              <div className="space-y-4 text-left">
                <div className="flex justify-between">
                  <span className="text-gray-400">Monday - Friday</span>
                  <span className="text-white font-semibold">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Saturday</span>
                  <span className="text-white font-semibold">9:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Sunday</span>
                  <span className="text-white font-semibold">Closed</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm mt-6">
                Available 24/7 via WhatsApp and email for urgent inquiries
              </p>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
