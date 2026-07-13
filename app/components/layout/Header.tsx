'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, LogOut, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { Button } from '@/app/components/ui/Button';
import { AnnouncementBanner } from '@/app/components/layout/AnnouncementBanner';
import { supabase } from '@/lib/supabase';
import { classNames } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Home',     href: '/' },
  { label: 'About',    href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact',  href: '/contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    checkAuth();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setIsLoggedIn(true);
        checkAdminStatus(session.user.id);
      } else {
        setIsLoggedIn(false);
        setIsAdmin(false);
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  async function checkAuth() {
    const { data } = await supabase.auth.getUser();
    if (data.user) {
      setIsLoggedIn(true);
      checkAdminStatus(data.user.id);
    }
  }

  async function checkAdminStatus(userId: string) {
    const { data } = await supabase
      .from('admins')
      .select('id')
      .eq('id', userId)
      .eq('is_active', true)
      .single();
    setIsAdmin(!!data);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setIsLoggedIn(false);
    setIsAdmin(false);
    setOpen(false);
    router.push('/');
  }

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <div className="sticky top-0 z-50">
      <AnnouncementBanner />
      <header
        className={classNames(
          'transition-smooth',
          scrolled
            ? 'glass border-b border-white/10 shadow-lg'
            : 'bg-dark-950/80 backdrop-blur-md border-b border-white/5'
        )}
      >
        <div className="container-main px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-xl flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-smooth">
                <span className="text-white font-black text-sm">CF</span>
              </div>
              <div className="hidden sm:block">
                <p className="text-base font-black gradient-text leading-none">CYBER FORCE</p>
                <p className="text-[10px] text-gray-500 leading-none tracking-wider">DIGITAL SERVICES</p>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={classNames(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-smooth',
                    isActive(link.href)
                      ? 'text-cyan-400 bg-cyan-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-2">
              {isLoggedIn ? (
                <>
                  {isAdmin && (
                    <Link href="/admin">
                      <Button variant="ghost" size="sm" icon={<ShieldCheck size={16} />}>Admin</Button>
                    </Link>
                  )}
                  <Link href="/dashboard">
                    <Button variant="secondary" size="sm" icon={<LayoutDashboard size={16} />}>Dashboard</Button>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-smooth"
                    title="Logout"
                  >
                    <LogOut size={18} />
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login">
                    <Button variant="ghost" size="sm">Login</Button>
                  </Link>
                  <Link href="/signup">
                    <Button variant="primary" size="sm">Sign Up</Button>
                  </Link>
                </>
              )}
            </div>

            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-smooth"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-white/10 bg-dark-900/95 backdrop-blur-xl animate-slide-in px-4 pb-6 pt-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={classNames(
                  'block px-3 py-2 rounded-lg text-sm font-medium transition-smooth',
                  isActive(link.href)
                    ? 'text-cyan-400 bg-cyan-500/10'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-white/10 space-y-2">
              {isLoggedIn ? (
                <>
                  {isAdmin && (
                    <Link href="/admin" onClick={() => setOpen(false)}>
                      <Button variant="ghost" size="sm" className="w-full" icon={<ShieldCheck size={16} />}>Admin Panel</Button>
                    </Link>
                  )}
                  <Link href="/dashboard" onClick={() => setOpen(false)}>
                    <Button variant="secondary" size="sm" className="w-full" icon={<LayoutDashboard size={16} />}>Dashboard</Button>
                  </Link>
                  <Button variant="danger" size="sm" className="w-full" onClick={handleLogout} icon={<LogOut size={16} />}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setOpen(false)}>
                    <Button variant="ghost" size="sm" className="w-full">Login</Button>
                  </Link>
                  <Link href="/signup" onClick={() => setOpen(false)}>
                    <Button variant="primary" size="sm" className="w-full">Sign Up Free</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
