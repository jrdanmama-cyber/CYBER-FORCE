'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { RefreshCw, Search, ChevronDown } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { Button } from '@/app/components/ui/Button';
import { Badge } from '@/app/components/ui/Badge';
import { Modal } from '@/app/components/ui/Modal';
import { supabase } from '@/lib/supabase';
import { formatDateTime } from '@/lib/utils';
import toast from 'react-hot-toast';

const STATUSES = ['all', 'pending', 'processing', 'completed', 'cancelled'];

interface Order {
  id: string;
  status: string;
  description: string;
  amount: number | null;
  created_at: string;
  updated_at: string;
  user?: { full_name: string; email: string; phone_number: string };
  service?: { name: string; icon: string };
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [updating, setUpdating] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    let query = supabase
      .from('orders')
      .select('id, status, description, amount, created_at, updated_at, user:user_id(full_name,email,phone_number), service:service_id(name,icon)')
      .order('created_at', { ascending: false });

    if (statusFilter !== 'all') query = query.eq('status', statusFilter);

    const { data } = await query;
    if (data) setOrders(data as any);
    setLoading(false);
  }, [statusFilter]);

  useEffect(() => { load(); }, [load]);

  async function updateStatus() {
    if (!selectedOrder || !newStatus) return;
    setUpdating(true);
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', selectedOrder.id);

    if (error) {
      toast.error('Failed to update order status');
    } else {
      toast.success(`Order status updated to "${newStatus}"`);
      setOrders((p) =>
        p.map((o) => (o.id === selectedOrder.id ? { ...o, status: newStatus } : o))
      );
      setSelectedOrder(null);
    }
    setUpdating(false);
  }

  const filtered = orders.filter((o) => {
    const term = search.toLowerCase();
    return (
      (o.user as any)?.full_name?.toLowerCase().includes(term) ||
      (o.user as any)?.email?.toLowerCase().includes(term) ||
      (o.service as any)?.name?.toLowerCase().includes(term) ||
      o.id.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Orders</h1>
          <p className="text-gray-400 text-sm">{orders.length} orders{statusFilter !== 'all' ? ` (${statusFilter})` : ''}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={load} icon={<RefreshCw size={16} />}>Refresh</Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-3.5 text-gray-500" />
            <input
              type="text"
              placeholder="Search orders…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-primary pl-9 w-full"
            />
          </div>

          {/* Status tabs */}
          <div className="flex gap-2 flex-wrap">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-smooth ${
                  statusFilter === s
                    ? 'bg-cyan-500 text-white'
                    : 'bg-dark-800 text-gray-400 hover:text-white hover:bg-dark-700'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card>
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-gray-400 text-center py-12">No orders found</p>
        ) : (
          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left">
                  <th className="pb-3 text-gray-400 font-medium">Order</th>
                  <th className="pb-3 text-gray-400 font-medium hidden md:table-cell">Customer</th>
                  <th className="pb-3 text-gray-400 font-medium hidden lg:table-cell">Date</th>
                  <th className="pb-3 text-gray-400 font-medium">Status</th>
                  <th className="pb-3 text-gray-400 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-white/5 transition-smooth">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{(order.service as any)?.icon}</span>
                        <div>
                          <p className="text-white font-medium">{(order.service as any)?.name || '—'}</p>
                          <p className="text-gray-500 text-xs">#{order.id.slice(0, 8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4 hidden md:table-cell">
                      <p className="text-white">{(order.user as any)?.full_name || '—'}</p>
                      <p className="text-gray-500 text-xs">{(order.user as any)?.email}</p>
                    </td>
                    <td className="py-3 pr-4 hidden lg:table-cell text-gray-400">
                      {formatDateTime(order.created_at)}
                    </td>
                    <td className="py-3 pr-4">
                      <Badge label={order.status} variant={order.status as any} />
                    </td>
                    <td className="py-3 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => { setSelectedOrder(order); setNewStatus(order.status); }}
                      >
                        Update
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Update Status Modal */}
      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title="Update Order Status"
        size="md"
      >
        {selectedOrder && (
          <div className="space-y-4">
            <div className="p-4 bg-dark-800/50 rounded-xl space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400 text-sm">Service</span>
                <span className="text-white text-sm">{(selectedOrder.service as any)?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 text-sm">Customer</span>
                <span className="text-white text-sm">{(selectedOrder.user as any)?.full_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 text-sm">Order ID</span>
                <span className="text-white text-xs font-mono">#{selectedOrder.id.slice(0, 12)}</span>
              </div>
              {selectedOrder.amount && (
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">Amount</span>
                  <span className="text-cyan-400 font-semibold text-sm">₦{selectedOrder.amount.toLocaleString()}</span>
                </div>
              )}
            </div>

            {selectedOrder.description && (
              <div>
                <p className="text-gray-400 text-sm mb-1">Description</p>
                <p className="text-gray-300 text-sm">{selectedOrder.description}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">New Status</label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="input-primary w-full"
              >
                {['pending', 'processing', 'completed', 'cancelled'].map((s) => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
            </div>

            <div className="flex gap-3 justify-end pt-2">
              <Button variant="ghost" onClick={() => setSelectedOrder(null)}>Cancel</Button>
              <Button variant="primary" loading={updating} onClick={updateStatus}>
                Update Status
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
