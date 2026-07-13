'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, Users, Package, ShoppingBag, MessageSquare,
  Star, Megaphone, HelpCircle, Settings, LogOut, Menu, X,
  BarChart3, ChevronRight
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { classNames } from '@/lib/utils';

const navItems = [
  { href: '/admin',               label: 'Dashboard',    icon: LayoutDashboard },
  { href: '/admin/users',         label: 'Users',        icon: Users },
  { href: '/admin/services',      label: 'Services',     icon: Package },
  { href: '/admin/orders',        label: 'Orders',       icon: ShoppingBag },
  { href: '/admin/messages',      label: 'Messages',     icon: MessageSquare },
  { href: '/admin/testimonials',  label: 'Testimonials', icon: Star },
  { href: '/admin/announcements', label: 'Announcements',icon: Megaphone },
  { href: '/admin/faqs',          label: 'FAQs',         icon: HelpCircle },
  { href: '/admin/analytics',     label: 'Analytics',    icon: BarChart3 },
  { href: '/admin/settings',      label: 'Settings',     icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminName, setAdminName] = useState('Admin');

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.push('/login');
        return;
      }
      setAdminName(data.user.user_metadata?.full_name || data.user.email || 'Admin');
    });
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success('Logged out successfully');
    router.push('/login');
  };

  const Sidebar = () => (
    <aside className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <Link href="/admin" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">CF</span>
          </div>
          <div>
            <p className="font-bold text-white leading-none">CYBER FORCE</p>
            <p className="text-xs text-cyan-400 leading-none mt-1">Admin Panel</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === '/admin'
              ? pathname === '/admin'
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={classNames(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-smooth group',
                isActive
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              )}
            >
              <Icon size={18} className={isActive ? 'text-cyan-400' : 'text-gray-500 group-hover:text-white'} />
              {item.label}
              {isActive && <ChevronRight size={14} className="ml-auto" />}
            </Link>
          );
        })}
      </nav>

      {/* User info + logout */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-3 px-1">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-bold">
              {adminName.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-white text-sm font-medium truncate">{adminName}</p>
            <p className="text-gray-500 text-xs">Administrator</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-red-400 hover:bg-red-500/10 text-sm transition-smooth"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen flex">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex w-64 flex-col flex-shrink-0 glass border-r border-white/10">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative w-64 glass border-r border-white/10 flex flex-col">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-40 glass border-b border-white/10 px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/5 text-gray-400"
          >
            <Menu size={20} />
          </button>
          <div>
            <h2 className="font-semibold text-white capitalize">
              {navItems.find((n) =>
                n.href === '/admin' ? pathname === '/admin' : pathname.startsWith(n.href)
              )?.label ?? 'Admin'}
            </h2>
          </div>
          <Link
            href="/"
            className="ml-auto text-sm text-gray-400 hover:text-cyan-400 transition-smooth"
          >
            View Site →
          </Link>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
