'use client';

import { MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import LanguageTransition from './LanguageTransition';

export default function Footer() {
  const { lang, t } = useLanguage();
  const f = t.footer;

  return (
    <footer className="bg-[#1A2315] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center mb-4">
              <img src="/anh/logo.jpg" alt="YUNA Việt Nam" className="h-10 md:h-12 w-auto object-contain rounded-lg bg-[#FFFDFB] p-1.5 shadow-sm" />
            </div>
            <p className="text-sm font-semibold text-[#DDD6CC]"><LanguageTransition>{tx(f.companyName, lang)}</LanguageTransition></p>
            <div className="space-y-2 text-sm text-[#A8A095]">
              <div className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5" />
                <span>Số 2 CK1-7 KĐT Vạn Phúc, Phường Vạn Phúc, Quận Hà Đông, Thành phố Hà Nội</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <a href="tel:0981551439" className="hover:text-[#E67E22] transition-colors">0981 551 439</a>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                <a href="mailto:yunavietnam.info@gmail.com" className="hover:text-[#E67E22] transition-colors">yunavietnam.info@gmail.com</a>
              </div>
            </div>
          </div>

          {/* Industries */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white"><LanguageTransition>{tx(f.industriesCol, lang)}</LanguageTransition></h3>
            <ul className="space-y-2 text-sm text-[#A8A095]">
              {f.industries.map((item, i) => (
                <li key={i}><a href="#industries" className="hover:text-[#E67E22] transition-colors"><LanguageTransition>{tx(item, lang)}</LanguageTransition></a></li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white"><LanguageTransition>{tx(f.supportCol, lang)}</LanguageTransition></h3>
            <ul className="space-y-2 text-sm text-[#A8A095]">
              {f.support.map((item, i) => (
                <li key={i}><a href={item.href} className="hover:text-[#E67E22] transition-colors"><LanguageTransition>{tx(item, lang)}</LanguageTransition></a></li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white"><LanguageTransition>{tx(f.connectCol, lang)}</LanguageTransition></h3>
            <div className="space-y-3">
              <a href="https://zalo.me/0981551439" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#0068FF] rounded-lg hover:bg-[#0052CC] transition-all">
                <MessageCircle className="w-4 h-4 mr-2" />
                Chat Zalo
              </a>
              <a href="https://www.facebook.com/yunavietnamfanpage/" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#1877F2] rounded-lg hover:bg-[#166FE5] transition-all">
                <svg className="w-4 h-4 mr-2 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2.1h-3v3.2h3V21h3.9z" />
                </svg>
                Facebook
              </a>
              <div className="text-sm text-[#A8A095]">
                <p className="font-semibold text-white mb-1"><LanguageTransition>{tx(f.hotline, lang)}</LanguageTransition></p>
                <a href="tel:0981551439" className="text-[#E67E22] hover:text-[#D97706] font-bold text-lg">0981 551 439</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2D3924] mt-12 pt-8 text-center">
          <p className="text-sm text-[#A8A095]"><LanguageTransition>{tx(f.copyright, lang)}</LanguageTransition></p>
        </div>
      </div>
    </footer>
  );
}

