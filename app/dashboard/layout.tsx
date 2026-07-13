'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, User, ShoppingBag, PlusCircle,
  Bell, Settings, LogOut, Menu, ChevronRight
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { getInitials, classNames } from '@/lib/utils';
import toast from 'react-hot-toast';

const navItems = [
  { href: '/dashboard',          label: 'Overview',        icon: LayoutDashboard },
  { href: '/dashboard/orders',   label: 'My Orders',       icon: ShoppingBag },
  { href: '/dashboard/request',  label: 'Request Service', icon: PlusCircle },
  { href: '/dashboard/profile',  label: 'Profile',         icon: User },
  { href: '/dashboard/settings', label: 'Settings',        icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    (async () => {
      const { data: authData } = await supabase.auth.getUser();
      if (!authData.user) { router.push('/login'); return; }
      const [{ data: p }, { count }] = await Promise.all([
        supabase.from('users').select('*').eq('id', authData.user.id).single(),
        supabase.from('orders').select('*', { count: 'exact', head: true })
          .eq('user_id', authData.user.id).eq('status', 'pending'),
      ]);
      if (p) setProfile(p);
      setPendingCount(count ?? 0);
    })();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success('Logged out');
    router.push('/');
  };

  const SidebarContent = () => (
    <aside className="flex flex-col h-full">
      <div className="p-6 border-b border-white/10">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">CF</span>
          </div>
          <div>
            <p className="font-bold text-white leading-none">CYBER FORCE</p>
            <p className="text-xs text-cyan-400 leading-none mt-1">My Dashboard</p>
          </div>
        </Link>
      </div>

      {profile && (
        <div className="px-4 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm">
                {getInitials(profile.full_name || profile.email)}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-white text-sm font-semibold truncate">{profile.full_name}</p>
              <p className="text-gray-500 text-xs truncate">{profile.email}</p>
            </div>
          </div>
        </div>
      )}

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === '/dashboard'
              ? pathname === '/dashboard'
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
              {item.href === '/dashboard/orders' && pendingCount > 0 && (
                <span className="ml-auto bg-yellow-500 text-black text-xs font-bold px-1.5 py-0.5 rounded-full">
                  {pendingCount}
                </span>
              )}
              {isActive && <ChevronRight size={14} className="ml-auto" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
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
      <div className="hidden lg:flex w-64 flex-col flex-shrink-0 glass border-r border-white/10">
        <SidebarContent />
      </div>

      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-64 glass border-r border-white/10 flex flex-col">
            <SidebarContent />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-40 glass border-b border-white/10 px-4 sm:px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/5 text-gray-400"
          >
            <Menu size={20} />
          </button>
          <h2 className="font-semibold text-white text-sm sm:text-base">
            {navItems.find((n) =>
              n.href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(n.href)
            )?.label ?? 'Dashboard'}
          </h2>
          <div className="ml-auto flex items-center gap-3">
            {pendingCount > 0 && (
              <Link href="/dashboard/orders" className="relative">
                <Bell size={20} className="text-gray-400 hover:text-cyan-400 transition-smooth" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center text-[10px] font-bold text-black">
                  {pendingCount}
                </span>
              </Link>
            )}
            <Link href="/" className="hidden sm:block text-sm text-gray-400 hover:text-cyan-400 transition-smooth">
              ← Site
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
