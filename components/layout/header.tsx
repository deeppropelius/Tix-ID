'use client';

import { useEffect, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { Bell, CircleUserRound, LogOut, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from '@/components/ui/toast';
import { createClient } from '@/utils/supabase/client';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/tickets', label: 'My Tickets' },
  { href: '/news', label: 'TIX ID News' },
];

const Header = () => {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    setUserMenuOpen(false);
    setMenuOpen(false);
    toast.add({
      title: 'Signed out',
      description: 'You have been signed out.',
      type: 'info',
    });
    router.refresh();
  };

  const firstName = (user?.user_metadata?.first_name as string | undefined)?.trim();
  const lastName = (user?.user_metadata?.last_name as string | undefined)?.trim();
  const displayName = [firstName, lastName].filter(Boolean).join(' ') || user?.email || 'User';
  const initial = (firstName || user?.email || 'U').charAt(0).toUpperCase();

  const renderProfileButton = () => {
    if (!user) {
      return (
        <Link
          href="/signin"
          aria-label="Sign In"
          className="transition-colors hover:text-black">
          <CircleUserRound className="h-6 w-6" />
        </Link>
      );
    }

    return (
      <button
        type="button"
        onClick={() => setUserMenuOpen((prev) => !prev)}
        aria-label="Account menu"
        aria-expanded={userMenuOpen}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-sm font-bold text-white shadow-sm transition-transform hover:scale-105">
        {initial}
      </button>
    );
  };

  return (
    <header className="relative z-40 border-b border-gray-100 bg-white font-semibold text-[#4a4949]">
      <nav className="flex items-center justify-between px-4 py-3 sm:px-8 lg:px-12">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <img
            src="/images/Header/Navbarlogo.svg"
            alt="Logo"
            className="h-auto w-20 sm:w-24 lg:w-28"
          />
        </Link>

        {/* Desktop Navigation Links & Icons */}
        <div className="hidden items-center gap-6 text-sm md:flex lg:gap-10 lg:text-base">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap transition-colors hover:text-black">
              {link.label}
            </Link>
          ))}

          <div ref={userMenuRef} className="relative ml-1 flex items-center gap-4 lg:gap-6">
            <button
              type="button"
              aria-label="Notifications"
              className="cursor-pointer transition-colors hover:text-black">
              <Bell className="h-5 w-5" />
            </button>
            {renderProfileButton()}

            {user && userMenuOpen && (
              <div className="absolute top-11 right-0 z-50 w-56 rounded-xl border border-gray-100 bg-white p-2 shadow-lg">
                <div className="border-b border-gray-100 px-3 py-2">
                  <p className="truncate text-sm font-semibold text-gray-900">{displayName}</p>
                  {user.email && (
                    <p className="truncate text-xs font-normal text-gray-500">{user.email}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="mt-1 flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50">
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Action Icons & Hamburger Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            aria-label="Notifications"
            className="cursor-pointer p-1 transition-colors hover:text-black">
            <Bell className="h-5 w-5" />
          </button>
          {renderProfileButton()}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="cursor-pointer rounded-md p-1 transition-colors hover:bg-gray-100 hover:text-black">
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="flex flex-col border-t border-gray-100 bg-white px-4 py-3 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-md px-2 py-2.5 text-sm transition-colors hover:bg-gray-50 hover:text-black">
              {link.label}
            </Link>
          ))}
          {user ? (
            <button
              type="button"
              onClick={handleSignOut}
              className="mt-1 flex cursor-pointer items-center gap-2 rounded-md px-2 py-2.5 text-left text-sm text-red-600 transition-colors hover:bg-red-50">
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          ) : (
            <Link
              href="/signin"
              onClick={() => setMenuOpen(false)}
              className="rounded-md px-2 py-2.5 text-sm text-[#1A2C50] transition-colors hover:bg-gray-50">
              Sign In
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
