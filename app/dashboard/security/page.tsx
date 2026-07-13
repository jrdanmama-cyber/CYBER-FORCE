'use client';

import React, { useState } from 'react';
import { Lock, Shield, CheckCircle } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { validatePassword } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function SecurityPage() {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ current: '', newPass: '', confirm: '' });
  const [errors, setErrors] = useState<{ [k: string]: string }>({});

  const strength = (() => {
    const p = form.newPass;
    let score = 0;
    if (p.length >= 8)        score++;
    if (/[A-Z]/.test(p))      score++;
    if (/[0-9]/.test(p))      score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  })();

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength];
  const strengthColor = ['', 'bg-red-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500'][strength];

  function handleChange(key: keyof typeof form, value: string) {
    setForm((p) => ({ ...p, [key]: value }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: '' }));
  }

  function validate() {
    const e: { [k: string]: string } = {};
    if (!form.current) e.current = 'Current password is required';
    if (!form.newPass) {
      e.newPass = 'New password is required';
    } else {
      const { isValid, errors: pwErrors } = validatePassword(form.newPass);
      if (!isValid) e.newPass = pwErrors[0];
    }
    if (form.newPass !== form.confirm) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);

    // Re-authenticate first (check current password)
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user?.email) { setSaving(false); return; }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: userData.user.email,
      password: form.current,
    });

    if (signInError) {
      setErrors({ current: 'Current password is incorrect' });
      setSaving(false);
      return;
    }

    const { error } = await supabase.auth.updateUser({ password: form.newPass });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Password changed successfully!');
      setForm({ current: '', newPass: '', confirm: '' });
    }
    setSaving(false);
  }

  return (
    <div className="space-y-6 max-w-lg">
      <div>
        <h2 className="text-2xl font-bold text-white">Security</h2>
        <p className="text-gray-400 text-sm">Manage your password and account security</p>
      </div>

      {/* Security Tips */}
      <Card className="border-cyan-500/20">
        <div className="flex items-start gap-3">
          <Shield size={20} className="text-cyan-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-white font-semibold text-sm mb-2">Security Tips</p>
            <ul className="space-y-1 text-gray-400 text-xs">
              <li>• Use a password you haven't used elsewhere</li>
              <li>• Combine letters, numbers, and special characters</li>
              <li>• Never share your password with anyone</li>
              <li>• Change your password regularly</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Change Password Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Card>
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Lock size={18} className="text-cyan-400" />
            Change Password
          </h3>

          <div className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              icon={<Lock size={18} />}
              value={form.current}
              onChange={(e) => handleChange('current', e.target.value)}
              error={errors.current}
              placeholder="Enter current password"
              required
            />

            <Input
              label="New Password"
              type="password"
              icon={<Lock size={18} />}
              value={form.newPass}
              onChange={(e) => handleChange('newPass', e.target.value)}
              error={errors.newPass}
              placeholder="Enter new password"
              required
            />

            {/* Strength indicator */}
            {form.newPass && (
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-500">Password strength</span>
                  <span className={strength >= 3 ? 'text-green-400' : strength === 2 ? 'text-yellow-400' : 'text-red-400'}>
                    {strengthLabel}
                  </span>
                </div>
                <div className="h-1.5 bg-dark-700 rounded-full overflow-hidden flex gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-full transition-all duration-300 ${i <= strength ? strengthColor : 'bg-dark-700'}`}
                    />
                  ))}
                </div>
                {/* Checklist */}
                <div className="mt-2 space-y-1">
                  {[
                    { label: '8+ characters',    met: form.newPass.length >= 8 },
                    { label: 'Uppercase letter', met: /[A-Z]/.test(form.newPass) },
                    { label: 'Number',           met: /[0-9]/.test(form.newPass) },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-1.5 text-xs">
                      <CheckCircle size={12} className={item.met ? 'text-green-400' : 'text-gray-600'} />
                      <span className={item.met ? 'text-green-400' : 'text-gray-500'}>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Input
              label="Confirm New Password"
              type="password"
              icon={<Lock size={18} />}
              value={form.confirm}
              onChange={(e) => handleChange('confirm', e.target.value)}
              error={errors.confirm}
              placeholder="Confirm new password"
              required
            />
          </div>
        </Card>

        <Button type="submit" variant="primary" size="lg" className="w-full" loading={saving} icon={<Lock size={18} />}>
          Update Password
        </Button>
      </form>
    </div>
  );
}
