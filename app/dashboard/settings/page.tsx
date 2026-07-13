'use client';

import React, { useState } from 'react';
import { Bell, Trash2, AlertTriangle } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Modal } from '@/app/components/ui/Modal';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function DashboardSettingsPage() {
  const router = useRouter();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    promotions: false,
    sms: false,
  });

  async function handleDeleteAccount() {
    setDeleting(true);
    try {
      const { data } = await supabase.auth.getUser();
      if (!data.user) return;

      // Delete user profile (orders cascade)
      await supabase.from('users').delete().eq('id', data.user.id);
      await supabase.auth.signOut();
      toast.success('Account deleted.');
      router.push('/');
    } catch {
      toast.error('Failed to delete account. Please contact support.');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-gray-400 text-sm">Manage your account preferences.</p>
      </div>

      {/* Notifications */}
      <Card>
        <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
          <Bell size={18} className="text-cyan-400" />
          Notification Preferences
        </h3>
        <div className="space-y-4">
          {[
            {
              key: 'orderUpdates' as const,
              label: 'Order Updates',
              description: 'Receive notifications when your order status changes',
            },
            {
              key: 'promotions' as const,
              label: 'Promotions & Offers',
              description: 'Hear about special offers and discounts',
            },
            {
              key: 'sms' as const,
              label: 'SMS Notifications',
              description: 'Receive SMS alerts for important updates',
            },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between p-3 rounded-xl bg-dark-800/50">
              <div>
                <p className="text-white font-medium text-sm">{item.label}</p>
                <p className="text-gray-500 text-xs mt-0.5">{item.description}</p>
              </div>
              <button
                onClick={() => setNotifications((p) => ({ ...p, [item.key]: !p[item.key] }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-smooth ${
                  notifications[item.key] ? 'bg-cyan-500' : 'bg-dark-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications[item.key] ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
          <Button variant="primary" size="sm" onClick={() => toast.success('Preferences saved!')}>
            Save Preferences
          </Button>
        </div>
      </Card>

      {/* Support */}
      <Card>
        <h3 className="text-lg font-bold text-white mb-3">Need Help?</h3>
        <p className="text-gray-400 text-sm mb-4">
          Our support team is available 24/7 via WhatsApp or email.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://wa.me/2349165262509"
            target="_blank"
            rel="noreferrer"
          >
            <Button variant="primary" size="sm">💬 WhatsApp Support</Button>
          </a>
          <a href="mailto:ask4cyberforce@gmail.com">
            <Button variant="secondary" size="sm">📧 Email Support</Button>
          </a>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="border border-red-500/30">
        <h3 className="text-lg font-bold text-red-400 mb-3 flex items-center gap-2">
          <AlertTriangle size={18} />
          Danger Zone
        </h3>
        <p className="text-gray-400 text-sm mb-4">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <Button
          variant="danger"
          size="sm"
          onClick={() => setDeleteOpen(true)}
          icon={<Trash2 size={16} />}
        >
          Delete Account
        </Button>
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Delete Account"
        size="sm"
      >
        <div className="text-center space-y-4">
          <div className="inline-flex p-4 rounded-full bg-red-500/20">
            <AlertTriangle size={40} className="text-red-400" />
          </div>
          <div>
            <p className="text-white font-semibold mb-2">Are you absolutely sure?</p>
            <p className="text-gray-400 text-sm">
              This will permanently delete your account, all your orders, and profile data. There is no way to recover this.
            </p>
          </div>
          <div className="flex gap-3 justify-center">
            <Button variant="ghost" onClick={() => setDeleteOpen(false)}>Cancel</Button>
            <Button variant="danger" loading={deleting} onClick={handleDeleteAccount}>
              Yes, Delete My Account
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
