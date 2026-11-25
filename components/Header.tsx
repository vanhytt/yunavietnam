'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<'VI' | '中文' | 'EN'>('VI');

  const navItems = [
    { label: 'Dịch vụ', href: '#dich-vu' },
    { label: 'Ngành hàng', href: '#nganh-hang' },
    { label: 'Quy trình', href: '#quy-trinh' },
    { label: 'Đối tác', href: '#doi-tac' },
    { label: 'Liên hệ', href: '#lien-he' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-[#E67E22] to-[#D97706]">
                <span className="text-white font-bold text-xl">Y</span>
              </div>
              <span className="text-2xl font-bold text-[#3F4E2C]">YUNA</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-gray-700 hover:text-[#E67E22] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Language Switcher & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
              {(['VI', '中文', 'EN'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    language === lang
                      ? 'bg-white text-[#E67E22] shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
            <a
              href="#lien-he"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#E67E22] rounded-lg hover:bg-[#D97706] transition-colors shadow-sm"
            >
              Đăng ký tư vấn
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#E67E22] hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 border-t border-gray-100">
                <div className="flex items-center justify-center space-x-2 mb-3">
                  {(['VI', '中文', 'EN'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
                        language === lang
                          ? 'bg-[#E67E22] text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
                <a
                  href="#lien-he"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full px-5 py-3 text-center text-sm font-semibold text-white bg-[#E67E22] rounded-lg hover:bg-[#D97706] transition-colors"
                >
                  Đăng ký tư vấn
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
