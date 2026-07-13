'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { Header } from '@/app/components/layout/Header';
import { Footer } from '@/app/components/layout/Footer';
import { Button } from '@/app/components/ui/Button';
import { Card } from '@/app/components/ui/Card';
import { Input } from '@/app/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { validateEmail } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setError('Email is required');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${process.env.NEXT_PUBLIC_APP_URL || window.location.origin}/reset-password`,
      });

      if (resetError) {
        toast.error(resetError.message);
        setError(resetError.message);
      } else {
        setSent(true);
        toast.success('Password reset email sent!');
      }
    } catch (err: any) {
      toast.error('Something went wrong. Please try again.');
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="section flex-grow flex items-center justify-center">
        <div className="w-full max-w-md px-4">
          {sent ? (
            <Card className="text-center">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-green-500/20 rounded-full">
                  <CheckCircle size={48} className="text-green-400" />
                </div>
              </div>
              <h1 className="text-3xl font-bold mb-3 text-white">Check Your Email</h1>
              <p className="text-gray-400 mb-2">
                We've sent a password reset link to:
              </p>
              <p className="text-cyan-400 font-semibold mb-6">{email}</p>
              <p className="text-gray-500 text-sm mb-8">
                Didn't receive it? Check your spam folder or try again in a few minutes.
              </p>
              <div className="space-y-3">
                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={() => setSent(false)}
                >
                  Try a different email
                </Button>
                <Link href="/login">
                  <Button variant="primary" className="w-full">
                    Back to Login
                  </Button>
                </Link>
              </div>
            </Card>
          ) : (
            <Card>
              <Link
                href="/login"
                className="inline-flex items-center text-gray-400 hover:text-cyan-400 text-sm mb-6 transition-smooth"
              >
                <ArrowLeft size={16} className="mr-2" />
                Back to Login
              </Link>

              <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2 text-white">Forgot Password?</h1>
                <p className="text-gray-400">
                  No worries — enter your email and we'll send you a reset link.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  icon={<Mail size={18} />}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  error={error}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  loading={loading}
                >
                  Send Reset Link
                </Button>
              </form>

              <p className="text-center text-gray-500 text-sm mt-6">
                Remembered your password?{' '}
                <Link href="/login" className="text-cyan-400 hover:text-cyan-300">
                  Sign in
                </Link>
              </p>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
