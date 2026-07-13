'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { ShoppingBag, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Badge } from '@/app/components/ui/Badge';
import { supabase } from '@/lib/supabase';
import { formatDateTime } from '@/lib/utils';

const STATUS_TABS = ['all', 'pending', 'processing', 'completed', 'cancelled'];

const STATUS_INFO: Record<string, { description: string }> = {
  pending:    { description: 'Your request has been received and is awaiting processing.' },
  processing: { description: 'Our team is actively working on your request.' },
  completed:  { description: 'Your request has been completed successfully.' },
  cancelled:  { description: 'This request was cancelled.' },
};

export default function UserOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data: authData } = await supabase.auth.getUser();
    if (!authData.user) return;

    let q = supabase
      .from('orders')
      .select('id, status, description, amount, created_at, updated_at, service:service_id(name, icon, category)')
      .eq('user_id', authData.user.id)
      .order('created_at', { ascending: false });

    if (statusFilter !== 'all') q = q.eq('status', statusFilter);

    const { data } = await q;
    if (data) setOrders(data);
    setLoading(false);
  }, [statusFilter]);

  useEffect(() => { load(); }, [load]);

  const completed = orders.filter((o) => o.status === 'completed').length;
  const pending   = orders.filter((o) => o.status === 'pending').length;

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">My Orders</h1>
          <p className="text-gray-400 text-sm">{orders.length} total</p>
        </div>
        <Button variant="ghost" size="sm" onClick={load} icon={<RefreshCw size={16} />}>Refresh</Button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total', value: orders.length, color: 'text-cyan-400' },
          { label: 'Pending', value: pending, color: 'text-yellow-400' },
          { label: 'Done', value: completed, color: 'text-green-400' },
        ].map((s) => (
          <div key={s.label} className="glass rounded-xl p-3 text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-gray-400 text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-2 flex-wrap">
        {STATUS_TABS.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-smooth ${
              statusFilter === s ? 'bg-cyan-500 text-white' : 'bg-dark-800 text-gray-400 hover:text-white'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
        </div>
      ) : orders.length === 0 ? (
        <Card className="text-center py-12">
          <ShoppingBag size={40} className="mx-auto text-gray-600 mb-4" />
          <p className="text-gray-400 mb-4">No orders yet.</p>
          <Link href="/dashboard/request">
            <Button variant="primary" size="sm">Request a Service</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => {
            const svc = order.service as any;
            const info = STATUS_INFO[order.status];
            const isExpanded = expandedId === order.id;

            return (
              <Card key={order.id} className="hover:border-cyan-500/40 transition-smooth">
                <button className="w-full text-left" onClick={() => setExpandedId(isExpanded ? null : order.id)}>
                  <div className="flex items-center gap-4">
                    <span className="text-3xl flex-shrink-0">{svc?.icon || 'P'}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold">{svc?.name || 'Service'}</p>
                      <p className="text-gray-500 text-xs">{formatDateTime(order.created_at)}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                      <Badge label={order.status} variant={order.status as any} />
                      {order.amount && (
                        <span className="text-cyan-400 text-sm font-semibold">
                          N{order.amount.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </button>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-white/10 space-y-3 animate-fade-in">
                    <div className="p-3 rounded-xl bg-dark-800/50">
                      <p className="text-white text-sm font-medium capitalize">{order.status}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{info?.description}</p>
                    </div>
                    {order.description && (
                      <div>
                        <p className="text-gray-400 text-xs mb-1">Your Request Details</p>
                        <p className="text-gray-300 text-sm">{order.description}</p>
                      </div>
                    )}
                    <p className="text-gray-600 text-xs">Order ID: #{order.id.slice(0, 12)}</p>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
