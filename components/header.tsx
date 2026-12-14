"use client";

import { useState } from "react";
import { Phone, Mail, Menu, X, Shield, Trophy } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface NavItem {
  name: string;
  href: string;
}

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems: NavItem[] = [
    { name: "Events", href: "/" },
    { name: "Results", href: "/results" },
    { name: "Courses", href: "/courses" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-amber-100 fixed w-full z-50 shadow-sm">
      {/* Top Contact Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm gap-1">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1.5">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>+91 9864646481</span>
            </div>
            <div className="w-px h-3.5 bg-white/25 hidden sm:block" />
            <div className="hidden sm:flex items-center space-x-1.5">
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>telanganachessacademy.com</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300 font-medium">
            <Trophy className="w-3.5 h-3.5" />
            <span>Tournaments &amp; Year-Round Chess Training (Online &amp; Offline)</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          {/* Logo Section */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center shadow-sm border border-amber-200 transform group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/logo.jpeg"
                alt="Telangana Chess Events Logo"
                width={48}
                height={48}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="flex flex-col">
              <span className="sm:text-xl text-base font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-amber-700 bg-clip-text text-transparent leading-tight">
                Telangana Chess Events
              </span>
              <span className="text-xs text-gray-500 font-medium">
                Tournaments &amp; Chess Training
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-blue-50 text-blue-700 font-semibold"
                      : "text-gray-700 hover:text-blue-700 hover:bg-blue-50/70"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <Link
              href="/admin"
              className={`ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 border ${
                pathname === "/admin"
                  ? "bg-slate-900 text-amber-300 border-slate-900"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-900 hover:text-white"
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Admin</span>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-700 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl rounded-b-2xl mx-4 mb-4 overflow-hidden">
            <div className="p-4 space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-700 font-semibold"
                        : "text-gray-700 hover:text-blue-700 hover:bg-blue-50"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <Link
                href="/admin"
                className="flex items-center gap-2 px-4 py-3 rounded-lg font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 transition-colors mt-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Shield className="w-4 h-4" />
                <span>Admin Panel</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
