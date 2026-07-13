'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Users, ShoppingBag, MessageSquare, Package,
  TrendingUp, Clock, CheckCircle, XCircle
} from 'lucide-react';
import { Card } from '@/app/components/ui/Card';
import { Badge } from '@/app/components/ui/Badge';
import { supabase } from '@/lib/supabase';
import { formatDateTime } from '@/lib/utils';

interface Stats {
  totalUsers: number;
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  newMessages: number;
  totalServices: number;
}

interface RecentOrder {
  id: string;
  status: string;
  created_at: string;
  description: string;
  user?: { full_name: string; email: string };
  service?: { name: string };
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0, totalOrders: 0, pendingOrders: 0,
    completedOrders: 0, newMessages: 0, totalServices: 0,
  });
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadStats(); }, []);

  async function loadStats() {
    try {
      setLoading(true);

      const [
        { count: usersCount },
        { count: ordersCount },
        { count: pendingCount },
        { count: completedCount },
        { count: messagesCount },
        { count: servicesCount },
        { data: orders },
      ] = await Promise.all([
        supabase.from('users').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('orders').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
        supabase.from('contact_messages').select('*', { count: 'exact', head: true }).eq('status', 'new'),
        supabase.from('services').select('*', { count: 'exact', head: true }).eq('is_active', true),
        supabase.from('orders')
          .select('id, status, created_at, description, user:user_id(full_name, email), service:service_id(name)')
          .order('created_at', { ascending: false })
          .limit(8),
      ]);

      setStats({
        totalUsers: usersCount ?? 0,
        totalOrders: ordersCount ?? 0,
        pendingOrders: pendingCount ?? 0,
        completedOrders: completedCount ?? 0,
        newMessages: messagesCount ?? 0,
        totalServices: servicesCount ?? 0,
      });

      if (orders) setRecentOrders(orders as any);
    } catch (e) {
      console.error('Error loading admin stats:', e);
    } finally {
      setLoading(false);
    }
  }

  const statCards = [
    { label: 'Total Users',      value: stats.totalUsers,     icon: Users,       color: 'text-cyan-400',   bg: 'bg-cyan-500/20',   href: '/admin/users' },
    { label: 'Total Orders',     value: stats.totalOrders,    icon: ShoppingBag, color: 'text-blue-400',   bg: 'bg-blue-500/20',   href: '/admin/orders' },
    { label: 'Pending Orders',   value: stats.pendingOrders,  icon: Clock,       color: 'text-yellow-400', bg: 'bg-yellow-500/20', href: '/admin/orders?status=pending' },
    { label: 'Completed',        value: stats.completedOrders,icon: CheckCircle, color: 'text-green-400',  bg: 'bg-green-500/20',  href: '/admin/orders?status=completed' },
    { label: 'New Messages',     value: stats.newMessages,    icon: MessageSquare,color: 'text-purple-400',bg: 'bg-purple-500/20', href: '/admin/messages' },
    { label: 'Active Services',  value: stats.totalServices,  icon: Package,     color: 'text-orange-400', bg: 'bg-orange-500/20', href: '/admin/services' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-gray-600 border-t-cyan-500 rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div>
        <h1 className="text-3xl font-bold text-white">Welcome back 👋</h1>
        <p className="text-gray-400 mt-1">Here's what's happening with CYBER FORCE today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.label} href={card.href}>
              <Card className="hover:border-cyan-500/50 hover:-translate-y-1 transition-smooth cursor-pointer">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">{card.label}</p>
                    <p className={`text-3xl font-bold mt-1 ${card.color}`}>{card.value}</p>
                  </div>
                  <div className={`p-2.5 rounded-xl ${card.bg}`}>
                    <Icon size={20} className={card.color} />
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Recent Orders */}
      <Card>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-white">Recent Orders</h2>
          <Link href="/admin/orders" className="text-sm text-cyan-400 hover:text-cyan-300">
            View all →
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No orders yet</p>
        ) : (
          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left">
                  <th className="pb-3 text-gray-400 font-medium">Customer</th>
                  <th className="pb-3 text-gray-400 font-medium hidden md:table-cell">Service</th>
                  <th className="pb-3 text-gray-400 font-medium hidden lg:table-cell">Date</th>
                  <th className="pb-3 text-gray-400 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/5 transition-smooth">
                    <td className="py-3 pr-4">
                      <p className="text-white font-medium">
                        {(order.user as any)?.full_name || 'Unknown'}
                      </p>
                      <p className="text-gray-500 text-xs">
                        {(order.user as any)?.email}
                      </p>
                    </td>
                    <td className="py-3 pr-4 hidden md:table-cell text-gray-300">
                      {(order.service as any)?.name || '—'}
                    </td>
                    <td className="py-3 pr-4 hidden lg:table-cell text-gray-400">
                      {formatDateTime(order.created_at)}
                    </td>
                    <td className="py-3">
                      <Badge label={order.status} variant={order.status as any} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Add Service',      href: '/admin/services?action=new', icon: '➕' },
          { label: 'Add FAQ',          href: '/admin/faqs?action=new',     icon: '❓' },
          { label: 'New Announcement', href: '/admin/announcements?action=new', icon: '📢' },
          { label: 'View Messages',    href: '/admin/messages',            icon: '💬' },
        ].map((action) => (
          <Link key={action.label} href={action.href}>
            <Card className="hover:border-cyan-500/50 hover:-translate-y-1 transition-smooth cursor-pointer text-center py-4">
              <div className="text-2xl mb-2">{action.icon}</div>
              <p className="text-white text-sm font-medium">{action.label}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
