'use client';

import React, { useEffect, useState } from 'react';
import { User, Phone, Mail, Save, Key } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { getInitials, validatePhoneNumber } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const [user, setUser]       = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);
  const [form, setForm]       = useState({ full_name: '', phone_number: '', bio: '' });
  const [pwForm, setPwForm]   = useState({ newPw: '', confirm: '' });
  const [pwErrors, setPwErrors] = useState<Record<string, string>>({});
  const [changingPw, setChangingPw] = useState(false);
  const [activeTab, setActiveTab]   = useState<'info' | 'security'>('info');

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) return;
      setUser(data.user);
      const { data: p } = await supabase.from('users').select('*').eq('id', data.user.id).single();
      if (p) { setProfile(p); setForm({ full_name: p.full_name || '', phone_number: p.phone_number || '', bio: p.bio || '' }); }
      setLoading(false);
    })();
  }, []);

  async function handleSave() {
    if (!form.full_name.trim()) { toast.error('Full name is required'); return; }
    if (form.phone_number && !validatePhoneNumber(form.phone_number)) { toast.error('Invalid phone number'); return; }
    setSaving(true);
    const { error } = await supabase.from('users').update({
      full_name: form.full_name.trim(),
      phone_number: form.phone_number.trim(),
      bio: form.bio.trim(),
    }).eq('id', user.id);
    if (error) toast.error('Failed to update profile');
    else { toast.success('Profile updated!'); setProfile((p: any) => ({ ...p, ...form })); }
    setSaving(false);
  }

  async function handleChangePw() {
    const errors: Record<string, string> = {};
    if (!pwForm.newPw || pwForm.newPw.length < 8) errors.newPw = 'Minimum 8 characters';
    if (pwForm.newPw !== pwForm.confirm) errors.confirm = 'Passwords do not match';
    setPwErrors(errors);
    if (Object.keys(errors).length > 0) return;
    setChangingPw(true);
    const { error } = await supabase.auth.updateUser({ password: pwForm.newPw });
    if (error) toast.error(error.message);
    else { toast.success('Password changed!'); setPwForm({ newPw: '', confirm: '' }); }
    setChangingPw(false);
  }

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
    </div>
  );

  return (
    <div className="max-w-2xl space-y-6">
      {/* Avatar */}
      <Card>
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center text-2xl font-bold text-white">
            {getInitials(profile?.full_name || user?.email || 'U')}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{profile?.full_name || 'Set your name'}</h2>
            <p className="text-gray-400 text-sm">{user?.email}</p>
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs mt-1 ${
              profile?.is_verified ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
              {profile?.is_verified ? 'Verified Account' : 'Pending Verification'}
            </span>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex gap-1 p-1 glass rounded-xl w-fit">
        {([['info', 'Personal Info'], ['security', 'Security']] as const).map(([tab, label]) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-smooth ${
              activeTab === tab ? 'bg-cyan-500 text-white' : 'text-gray-400 hover:text-white'}`}>
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'info' && (
        <Card>
          <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
            <User size={18} className="text-cyan-400" /> Personal Information
          </h3>
          <div className="space-y-4">
            <Input label="Full Name" icon={<User size={16} />} value={form.full_name}
              onChange={(e) => setForm((p) => ({ ...p, full_name: e.target.value }))} placeholder="Your full name" required />
            <Input label="Email Address" icon={<Mail size={16} />} value={user?.email || ''} readOnly disabled helperText="Email cannot be changed" />
            <Input label="Phone Number" icon={<Phone size={16} />} value={form.phone_number}
              onChange={(e) => setForm((p) => ({ ...p, phone_number: e.target.value }))} placeholder="09165262509" type="tel" />
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Bio (optional)</label>
              <textarea value={form.bio} onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))} rows={3}
                placeholder="A brief description…"
                className="w-full px-4 py-3 rounded-lg bg-dark-800 border border-dark-700 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-smooth resize-none" />
            </div>
            <Button variant="primary" onClick={handleSave} loading={saving} icon={<Save size={16} />}>Save Changes</Button>
          </div>
        </Card>
      )}

      {activeTab === 'security' && (
        <div className="space-y-4">
          <Card>
            <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
              <Key size={18} className="text-cyan-400" /> Change Password
            </h3>
            <div className="space-y-4">
              <Input label="New Password" type="password" value={pwForm.newPw}
                onChange={(e) => { setPwForm((p) => ({ ...p, newPw: e.target.value })); setPwErrors({}); }}
                error={pwErrors.newPw} placeholder="••••••••" helperText="Min 8 characters" />
              <Input label="Confirm Password" type="password" value={pwForm.confirm}
                onChange={(e) => { setPwForm((p) => ({ ...p, confirm: e.target.value })); setPwErrors({}); }}
                error={pwErrors.confirm} placeholder="••••••••" />
              <div className="flex gap-4 text-xs">
                {[
                  { label: '8+ chars', met: pwForm.newPw.length >= 8 },
                  { label: 'Uppercase', met: /[A-Z]/.test(pwForm.newPw) },
                  { label: 'Number', met: /[0-9]/.test(pwForm.newPw) },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-1">
                    <div className={`w-2 h-2 rounded-full ${item.met ? 'bg-green-400' : 'bg-gray-600'}`} />
                    <span className={item.met ? 'text-green-400' : 'text-gray-500'}>{item.label}</span>
                  </div>
                ))}
              </div>
              <Button variant="primary" onClick={handleChangePw} loading={changingPw} icon={<Key size={16} />}>Update Password</Button>
            </div>
          </Card>
          <Card>
            <h3 className="text-lg font-bold text-white mb-3">Account Details</h3>
            <div className="space-y-3 text-sm">
              {[
                { label: 'Member Since', value: new Date(user?.created_at).toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' }) },
                { label: 'Account Status', value: profile?.is_verified ? 'Verified' : 'Pending' },
                { label: 'User ID', value: `${user?.id?.slice(0, 16)}…` },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between py-2 border-b border-white/10 last:border-0">
                  <span className="text-gray-400">{label}</span>
                  <span className="text-white font-mono text-xs">{value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
