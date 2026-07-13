'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, CheckCircle, XCircle } from 'lucide-react';
import { Header } from '@/app/components/layout/Header';
import { Footer } from '@/app/components/layout/Footer';
import { Button } from '@/app/components/ui/Button';
import { Card } from '@/app/components/ui/Card';
import { Input } from '@/app/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { validatePassword } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [hasSession, setHasSession] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<{ [k: string]: string }>({});

  // Supabase delivers the reset token via the URL hash; the auth listener picks it up.
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY' && session) {
        setHasSession(true);
      }
      setCheckingSession(false);
    });

    // Also try to pick up an existing session (e.g. page reload)
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setHasSession(true);
      setCheckingSession(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const validate = () => {
    const newErrors: { [k: string]: string } = {};
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else {
      const { isValid, errors: pwErrors } = validatePassword(formData.password);
      if (!isValid) newErrors.password = pwErrors[0];
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const { error } = await supabase.auth.updateUser({ password: formData.password });

      if (error) {
        toast.error(error.message);
        setErrors({ submit: error.message });
      } else {
        setDone(true);
        toast.success('Password updated successfully!');
        setTimeout(() => router.push('/login'), 3000);
      }
    } catch (err: any) {
      toast.error('Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="section flex-grow flex items-center justify-center">
        <div className="w-full max-w-md px-4">
          {done ? (
            <Card className="text-center">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-green-500/20 rounded-full">
                  <CheckCircle size={48} className="text-green-400" />
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-3 text-white">Password Updated!</h2>
              <p className="text-gray-400 mb-6">
                Your password has been changed. Redirecting you to login…
              </p>
              <Link href="/login">
                <Button variant="primary" className="w-full">Go to Login</Button>
              </Link>
            </Card>
          ) : !hasSession ? (
            <Card className="text-center">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-red-500/20 rounded-full">
                  <XCircle size={48} className="text-red-400" />
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-3 text-white">Invalid or Expired Link</h2>
              <p className="text-gray-400 mb-6">
                This password reset link is invalid or has expired. Please request a new one.
              </p>
              <Link href="/forgot-password">
                <Button variant="primary" className="w-full">Request New Link</Button>
              </Link>
            </Card>
          ) : (
            <Card>
              <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2 text-white">Set New Password</h1>
                <p className="text-gray-400">Choose a strong password for your account.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {errors.submit && (
                  <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
                    <p className="text-red-400 text-sm">{errors.submit}</p>
                  </div>
                )}

                <Input
                  label="New Password"
                  type="password"
                  name="password"
                  icon={<Lock size={18} />}
                  value={formData.password}
                  onChange={handleChange}
                  error={errors.password}
                  placeholder="••••••••"
                  helperText="Min 8 chars, 1 uppercase, 1 number"
                  required
                />

                <Input
                  label="Confirm New Password"
                  type="password"
                  name="confirmPassword"
                  icon={<Lock size={18} />}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  error={errors.confirmPassword}
                  placeholder="••••••••"
                  required
                />

                {/* Password strength indicators */}
                <div className="space-y-1">
                  {[
                    { label: '8+ characters', met: formData.password.length >= 8 },
                    { label: 'Uppercase letter', met: /[A-Z]/.test(formData.password) },
                    { label: 'Number', met: /[0-9]/.test(formData.password) },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2 text-sm">
                      <div
                        className={`w-3 h-3 rounded-full flex-shrink-0 ${
                          item.met ? 'bg-green-400' : 'bg-gray-600'
                        }`}
                      />
                      <span className={item.met ? 'text-green-400' : 'text-gray-500'}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  loading={loading}
                >
                  Update Password
                </Button>
              </form>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
