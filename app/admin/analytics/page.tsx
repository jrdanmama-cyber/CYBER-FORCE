'use client';

import React, { useEffect, useState } from 'react';
import { Users, ShoppingBag, TrendingUp, MessageSquare, CheckCircle, Clock, XCircle, BarChart3 } from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { supabase } from '@/lib/supabase';

interface AnalyticsData {
  totalUsers: number;
  newUsersThisMonth: number;
  totalOrders: number;
  pendingOrders: number;
  processingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  newMessages: number;
  totalServices: number;
  totalTestimonials: number;
  pendingTestimonials: number;
  ordersByStatus: { status: string; count: number; pct: number }[];
  recentSignups: { date: string; count: number }[];
}

const STATUS_COLORS: Record<string, string> = {
  pending:    'bg-yellow-500',
  processing: 'bg-blue-500',
  completed:  'bg-green-500',
  cancelled:  'bg-red-500',
};

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    try {
      const now = new Date();
      const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

      const [
        { count: totalUsers },
        { count: newUsersThisMonth },
        { count: totalOrders },
        { count: pendingOrders },
        { count: processingOrders },
        { count: completedOrders },
        { count: cancelledOrders },
        { count: newMessages },
        { count: totalServices },
        { count: totalTestimonials },
        { count: pendingTestimonials },
      ] = await Promise.all([
        supabase.from('users').select('*', { count: 'exact', head: true }),
        supabase.from('users').select('*', { count: 'exact', head: true }).gte('created_at', firstDayOfMonth),
        supabase.from('orders').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'processing'),
        supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
        supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'cancelled'),
        supabase.from('contact_messages').select('*', { count: 'exact', head: true }).eq('status', 'new'),
        supabase.from('services').select('*', { count: 'exact', head: true }).eq('is_active', true),
        supabase.from('testimonials').select('*', { count: 'exact', head: true }),
        supabase.from('testimonials').select('*', { count: 'exact', head: true }).eq('is_approved', false),
      ]);

      const total = totalOrders ?? 0;
      const ordersByStatus = [
        { status: 'pending',    count: pendingOrders    ?? 0 },
        { status: 'processing', count: processingOrders ?? 0 },
        { status: 'completed',  count: completedOrders  ?? 0 },
        { status: 'cancelled',  count: cancelledOrders  ?? 0 },
      ].map((s) => ({ ...s, pct: total > 0 ? Math.round((s.count / total) * 100) : 0 }));

      setData({
        totalUsers:          totalUsers ?? 0,
        newUsersThisMonth:   newUsersThisMonth ?? 0,
        totalOrders:         total,
        pendingOrders:       pendingOrders ?? 0,
        processingOrders:    processingOrders ?? 0,
        completedOrders:     completedOrders ?? 0,
        cancelledOrders:     cancelledOrders ?? 0,
        newMessages:         newMessages ?? 0,
        totalServices:       totalServices ?? 0,
        totalTestimonials:   totalTestimonials ?? 0,
        pendingTestimonials: pendingTestimonials ?? 0,
        ordersByStatus,
        recentSignups:       [],
      });
    } catch (e) {
      console.error('Analytics load error:', e);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
      </div>
    );
  }

  if (!data) return null;

  const completionRate = data.totalOrders > 0
    ? Math.round((data.completedOrders / data.totalOrders) * 100)
    : 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-gray-400 text-sm">Platform overview and performance metrics</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Users',     value: data.totalUsers,     sub: `+${data.newUsersThisMonth} this month`, icon: Users,        color: 'text-cyan-400',   bg: 'bg-cyan-500/20' },
          { label: 'Total Orders',    value: data.totalOrders,    sub: `${completionRate}% completion rate`,   icon: ShoppingBag,   color: 'text-blue-400',   bg: 'bg-blue-500/20' },
          { label: 'Active Services', value: data.totalServices,  sub: 'Live on platform',                     icon: TrendingUp,    color: 'text-green-400',  bg: 'bg-green-500/20' },
          { label: 'New Messages',    value: data.newMessages,    sub: 'Awaiting response',                    icon: MessageSquare, color: 'text-purple-400', bg: 'bg-purple-500/20' },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-xl ${kpi.bg}`}>
                  <Icon size={20} className={kpi.color} />
                </div>
              </div>
              <p className={`text-3xl font-bold ${kpi.color}`}>{kpi.value}</p>
              <p className="text-gray-400 text-sm mt-1">{kpi.label}</p>
              <p className="text-gray-600 text-xs mt-0.5">{kpi.sub}</p>
            </Card>
          );
        })}
      </div>

      {/* Orders by Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-bold text-white mb-5">Orders by Status</h2>
          <div className="space-y-4">
            {data.ordersByStatus.map((item) => (
              <div key={item.status}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-gray-300 text-sm capitalize">{item.status}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-semibold text-sm">{item.count}</span>
                    <span className="text-gray-500 text-xs">({item.pct}%)</span>
                  </div>
                </div>
                <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${STATUS_COLORS[item.status] || 'bg-gray-500'}`}
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Operational Stats */}
        <Card>
          <h2 className="text-lg font-bold text-white mb-5">Operational Summary</h2>
          <div className="space-y-3">
            {[
              { label: 'Completion Rate',        value: `${completionRate}%`,          icon: CheckCircle,  color: 'text-green-400' },
              { label: 'Pending Orders',          value: data.pendingOrders,            icon: Clock,        color: 'text-yellow-400' },
              { label: 'Orders In Processing',   value: data.processingOrders,         icon: BarChart3,    color: 'text-blue-400' },
              { label: 'Cancelled Orders',       value: data.cancelledOrders,          icon: XCircle,      color: 'text-red-400' },
              { label: 'Testimonials Pending',   value: data.pendingTestimonials,      icon: MessageSquare,color: 'text-orange-400' },
            ].map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.label} className="flex items-center justify-between p-3 rounded-xl bg-dark-800/50">
                  <div className="flex items-center gap-3">
                    <Icon size={18} className={row.color} />
                    <span className="text-gray-300 text-sm">{row.label}</span>
                  </div>
                  <span className={`font-bold ${row.color}`}>{row.value}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Testimonials Overview */}
      <Card>
        <h2 className="text-lg font-bold text-white mb-5">Testimonials Overview</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-center">
            <p className="text-3xl font-bold text-green-400">
              {data.totalTestimonials - data.pendingTestimonials}
            </p>
            <p className="text-gray-400 text-sm mt-1">Approved & Live</p>
          </div>
          <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-center">
            <p className="text-3xl font-bold text-yellow-400">{data.pendingTestimonials}</p>
            <p className="text-gray-400 text-sm mt-1">Awaiting Approval</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
