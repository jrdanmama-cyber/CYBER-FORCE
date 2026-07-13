'use client';

import Link from 'next/link';
import { Header } from '@/app/components/layout/Header';
import { Footer } from '@/app/components/layout/Footer';
import { Button } from '@/app/components/ui/Button';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow flex items-center justify-center section">
        <div className="container-main text-center">
          <div className="mb-8">
            <p className="text-8xl font-bold gradient-text mb-4">404</p>
            <h1 className="text-4xl font-bold mb-4 text-white">Page Not Found</h1>
            <p className="text-xl text-gray-400 mb-8 max-w-md mx-auto">
              Sorry, the page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button variant="primary" size="lg" icon={<ArrowLeft size={20} />}>
                Go Home
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="secondary" size="lg">
                Browse Services
              </Button>
            </Link>
          </div>

          <div className="mt-16 p-8 glass rounded-2xl max-w-md mx-auto">
            <p className="text-gray-300 mb-4">
              Need help? Contact our support team:
            </p>
            <p className="text-cyan-400 font-semibold mb-2">09165262509</p>
            <p className="text-gray-400">ask4cyberforce@gmail.com</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
