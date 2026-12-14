'use client';

import { useState } from 'react';
import { Bell, CircleUserRound, Menu, X } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/tickets', label: 'My Tickets' },
  { href: '/news', label: 'TIX ID News' },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative border-b border-gray-100 bg-white font-semibold text-[#4a4949]">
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

          <div className="ml-1 flex items-center gap-4 lg:gap-6">
            <button
              type="button"
              aria-label="Notifications"
              className="cursor-pointer transition-colors hover:text-black">
              <Bell className="h-5 w-5" />
            </button>
            <Link
              href="/signin"
              aria-label="User Profile"
              className="transition-colors hover:text-black">
              <CircleUserRound className="h-6 w-6" />
            </Link>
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
          <Link
            href="/signin"
            aria-label="User Profile"
            className="p-1 transition-colors hover:text-black">
            <CircleUserRound className="h-6 w-6" />
          </Link>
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
        </div>
      )}
    </header>
  );
};

export default Header;
