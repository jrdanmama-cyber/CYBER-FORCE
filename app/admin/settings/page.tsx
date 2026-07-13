'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Save, RefreshCw, Settings } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Input, Textarea } from '@/app/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { sanitizeInput } from '@/lib/utils';
import toast from 'react-hot-toast';

interface SettingsMap { [key: string]: string }

const DEFAULT_SETTINGS: SettingsMap = {
  site_name:           'CYBER FORCE',
  tagline:             'Fast • Secure • Professional Digital Services',
  phone:               '09165262509',
  whatsapp:            '09165262509',
  email:               'ask4cyberforce@gmail.com',
  address:             'Numan, Adamawa State, Nigeria',
  business_hours:      'Mon–Fri: 8AM–6PM | Sat: 9AM–2PM',
  facebook_url:        '',
  twitter_url:         '',
  instagram_url:       '',
  linkedin_url:        '',
  hero_title:          'Digital Services Made Simple',
  hero_subtitle:       'Fast • Secure • Professional Digital Services for all your NIN, BVN, CAC, and telecom needs.',
  maintenance_mode:    'false',
  allow_registrations: 'true',
};

const SECTIONS = [
  {
    label: 'Company Information',
    keys: ['site_name', 'tagline', 'phone', 'whatsapp', 'email', 'address', 'business_hours'],
  },
  {
    label: 'Social Media Links',
    keys: ['facebook_url', 'twitter_url', 'instagram_url', 'linkedin_url'],
  },
  {
    label: 'Homepage Content',
    keys: ['hero_title', 'hero_subtitle'],
  },
  {
    label: 'Platform Controls',
    keys: ['maintenance_mode', 'allow_registrations'],
  },
];

const LABELS: Record<string, string> = {
  site_name:           'Site Name',
  tagline:             'Tagline',
  phone:               'Phone Number',
  whatsapp:            'WhatsApp Number',
  email:               'Contact Email',
  address:             'Business Address',
  business_hours:      'Business Hours',
  facebook_url:        'Facebook URL',
  twitter_url:         'Twitter / X URL',
  instagram_url:       'Instagram URL',
  linkedin_url:        'LinkedIn URL',
  hero_title:          'Hero Headline',
  hero_subtitle:       'Hero Subtitle',
  maintenance_mode:    'Maintenance Mode',
  allow_registrations: 'Allow New Registrations',
};

const BOOLEAN_KEYS = ['maintenance_mode', 'allow_registrations'];
const TEXTAREA_KEYS = ['hero_subtitle', 'business_hours', 'address'];

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SettingsMap>({ ...DEFAULT_SETTINGS });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase.from('content_settings').select('key, value');
    if (data) {
      const map: SettingsMap = { ...DEFAULT_SETTINGS };
      data.forEach((row: { key: string; value: string }) => { map[row.key] = row.value ?? ''; });
      setSettings(map);
    }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  function handleChange(key: string, value: string) {
    setSettings((p) => ({ ...p, [key]: value }));
  }

  async function handleSave() {
    setSaving(true);
    try {
      const upserts = Object.entries(settings).map(([key, value]) => ({ key, value: sanitizeInput(value) }));
      const { error } = await supabase
        .from('content_settings')
        .upsert(upserts, { onConflict: 'key' });

      if (error) toast.error('Failed to save settings');
      else toast.success('Settings saved successfully!');
    } catch {
      toast.error('An error occurred');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-3xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-gray-400 text-sm">Configure your platform</p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" size="sm" onClick={load} icon={<RefreshCw size={16} />}>Reset</Button>
          <Button variant="primary" size="sm" onClick={handleSave} loading={saving} icon={<Save size={16} />}>
            Save All
          </Button>
        </div>
      </div>

      {/* Sections */}
      {SECTIONS.map((section) => (
        <Card key={section.label}>
          <h2 className="text-lg font-bold text-white mb-5 pb-3 border-b border-white/10 flex items-center gap-2">
            <Settings size={18} className="text-cyan-400" />
            {section.label}
          </h2>

          <div className="space-y-4">
            {section.keys.map((key) => {
              const isBoolean = BOOLEAN_KEYS.includes(key);
              const isTextarea = TEXTAREA_KEYS.includes(key);
              const label = LABELS[key] || key;

              if (isBoolean) {
                return (
                  <div key={key} className="flex items-center justify-between p-3 rounded-xl bg-dark-800/50">
                    <div>
                      <p className="text-white font-medium text-sm">{label}</p>
                      <p className="text-gray-500 text-xs">
                        {key === 'maintenance_mode'
                          ? 'When enabled, the site shows a maintenance page to visitors'
                          : 'Allow new users to register accounts'}
                      </p>
                    </div>
                    <button
                      onClick={() => handleChange(key, settings[key] === 'true' ? 'false' : 'true')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-smooth ${
                        settings[key] === 'true' ? 'bg-cyan-500' : 'bg-dark-600'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          settings[key] === 'true' ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              if (isTextarea) {
                return (
                  <Textarea
                    key={key}
                    label={label}
                    value={settings[key] || ''}
                    onChange={(e) => handleChange(key, e.target.value)}
                    rows={3}
                    placeholder={DEFAULT_SETTINGS[key]}
                  />
                );
              }

              return (
                <Input
                  key={key}
                  label={label}
                  type={key.includes('email') ? 'email' : key.includes('url') ? 'url' : 'text'}
                  value={settings[key] || ''}
                  onChange={(e) => handleChange(key, e.target.value)}
                  placeholder={DEFAULT_SETTINGS[key]}
                />
              );
            })}
          </div>
        </Card>
      ))}

      {/* Save Button (bottom) */}
      <div className="flex justify-end pb-8">
        <Button variant="primary" onClick={handleSave} loading={saving} size="lg" icon={<Save size={18} />}>
          Save All Settings
        </Button>
      </div>
    </div>
  );
}
