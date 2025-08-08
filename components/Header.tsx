'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Bitcoin, Menu, UserCircle2, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: '核心功能', href: '/#features' },
  { name: '数据源', href: '/#data-sources' },
  { name: '用户反馈', href: '/#testimonials' },
];

export function Header() {
  const { data: session, status } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const UserAuth = () => {
    if (status === 'loading') {
      return <div className="size-8 bg-gray-600 rounded-full animate-pulse" />;
    }
    if (session) {
      return (
        <Link href="/insights" title="进入应用">
          <UserCircle2 className="size-8 text-white hover:text-orange-400 transition-colors" />
        </Link>
      );
    }
    return (
      <Link
        href="/login"
        className="px-4 py-2 text-sm font-medium text-white bg-gray-700/50 rounded-md hover:bg-gray-600/80 transition-colors"
      >
        登录
      </Link>
    );
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          pathname === '/'
            ? isScrolled
              ? 'bg-blue-900/80 backdrop-blur-sm shadow-md'
              : 'bg-transparent'
            : 'bg-blue-900/80 backdrop-blur-sm shadow-md'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Brand */}
            <Link href="/" className="flex items-center gap-2">
              <Bitcoin className="size-8 text-orange-500" />
              <span className="text-xl font-bold text-white">
                Crypto Insights
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Right side actions */}
            <div className="hidden md:flex items-center gap-4">
              <button
                type="button"
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                中 / EN
              </button>
              <UserAuth />
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button type="button" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? (
                  <X className="size-6 text-white" />
                ) : (
                  <Menu className="size-6 text-white" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-gray-900/95 backdrop-blur-sm pt-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col items-center text-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-gray-200 hover:text-white"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <hr className="w-full border-gray-700 my-4" />
            <div className="flex items-center gap-6">
              <button
                type="button"
                className="text-lg font-medium text-gray-200 hover:text-white"
              >
                中 / EN
              </button>
              <UserAuth />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
