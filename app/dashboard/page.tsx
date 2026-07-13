'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, CheckCircle, Clock, PlusCircle, ArrowRight } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Badge } from '@/app/components/ui/Badge';
import { supabase } from '@/lib/supabase';
import { formatDateTime } from '@/lib/utils';

export default function DashboardOverview() {
  const [profile, setProfile] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: authData } = await supabase.auth.getUser();
      if (!authData.user) return;

      const [{ data: p }, { data: o }] = await Promise.all([
        supabase.from('users').select('*').eq('id', authData.user.id).single(),
        supabase
          .from('orders')
          .select('id, status, created_at, service:service_id(name, icon)')
          .eq('user_id', authData.user.id)
          .order('created_at', { ascending: false })
          .limit(5),
      ]);

      if (p) setProfile(p);
      if (o) setOrders(o);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
      </div>
    );
  }

  const completed = orders.filter((o) => o.status === 'completed').length;
  const pending   = orders.filter((o) => o.status === 'pending').length;

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Welcome Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-cyan-600/10 border border-cyan-500/30">
        <h1 className="text-2xl font-bold text-white mb-1">
          Welcome back{profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}! 👋
        </h1>
        <p className="text-gray-300">Manage your service requests and track your orders below.</p>
        <div className="mt-4">
          <Link href="/dashboard/request">
            <Button variant="primary" icon={<PlusCircle size={18} />}>Request a Service</Button>
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total',     value: orders.length, icon: ShoppingBag, color: 'text-cyan-400',   bg: 'bg-cyan-500/20' },
          { label: 'Pending',   value: pending,        icon: Clock,       color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
          { label: 'Completed', value: completed,      icon: CheckCircle, color: 'text-green-400',  bg: 'bg-green-500/20' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="text-center">
              <div className={`inline-flex p-2 rounded-xl mb-2 ${stat.bg}`}>
                <Icon size={20} className={stat.color} />
              </div>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-gray-400 text-xs mt-0.5">{stat.label}</p>
            </Card>
          );
        })}
      </div>

      {/* Recent Orders */}
      <Card>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-white">Recent Orders</h2>
          <Link href="/dashboard/orders">
            <Button variant="ghost" size="sm" icon={<ArrowRight size={14} />}>View All</Button>
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-10">
            <ShoppingBag size={40} className="mx-auto text-gray-600 mb-3" />
            <p className="text-gray-400 mb-4">You haven't placed any orders yet.</p>
            <Link href="/dashboard/request">
              <Button variant="primary" size="sm">Request Your First Service</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <div key={order.id} className="flex items-center gap-4 p-3 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-smooth">
                <span className="text-2xl flex-shrink-0">
                  {(order.service as any)?.icon || '📋'}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium truncate">
                    {(order.service as any)?.name || 'Service'}
                  </p>
                  <p className="text-gray-500 text-xs">{formatDateTime(order.created_at)}</p>
                </div>
                <Badge label={order.status} variant={order.status as any} />
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Profile Completeness */}
      {profile && (!profile.phone_number || !profile.full_name) && (
        <Card className="border-yellow-500/30">
          <div className="flex items-start gap-3">
            <span className="text-2xl">⚠️</span>
            <div className="flex-1">
              <p className="text-white font-semibold mb-1">Complete your profile</p>
              <p className="text-gray-400 text-sm mb-3">
                Add your phone number and full name to speed up service requests.
              </p>
              <Link href="/dashboard/profile">
                <Button variant="secondary" size="sm">Update Profile</Button>
              </Link>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
