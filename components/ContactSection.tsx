'use client';

import { useEffect, useState } from 'react';
import { Check, MessageCircle, Phone, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import { PRODUCT_QUOTE_EVENT, type ProductQuoteRequest } from '@/lib/product-quote';
import MotionReveal from './MotionReveal';
import LanguageTransition from './LanguageTransition';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactSection() {
  const { lang, t } = useLanguage();
  const c = t.contact;
  const f = c.form;

  const [formState, setFormState] = useState<FormState>('idle');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    industry: '',
    product: '',
    quantity: '',
    note: '',
  });

  useEffect(() => {
    const handleProductQuote = (event: Event) => {
      const { productName, model } = (event as CustomEvent<ProductQuoteRequest>).detail;
      const productReference = model ? `${productName} (${model})` : productName;
      setFormState('idle');
      setFormData((current) => ({
        ...current,
        product: productReference,
        note: tx(t.products.productQuoteNote, lang).replace('{product}', productReference),
      }));
    };

    window.addEventListener(PRODUCT_QUOTE_EVENT, handleProductQuote);
    return () => window.removeEventListener(PRODUCT_QUOTE_EVENT, handleProductQuote);
  }, [lang, t.products.productQuoteNote]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, language: lang }),
      });

      const result = await response.json();

      if (result.success) {
        setFormState('success');
        setFormData({ fullName: '', phone: '', industry: '', product: '', quantity: '', note: '' });
      } else {
        setFormState('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setFormState('error');
    }
  };

  const resetForm = () => {
    setFormState('idle');
    setFormData({ fullName: '', phone: '', industry: '', product: '', quantity: '', note: '' });
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 md:py-32 bg-gradient-to-b from-[#F9EFE6] to-[#FDF8F3] relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" 
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} 
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Double-Bezel Card Architecture */}
        <MotionReveal>
          <div className="bg-gradient-to-br from-[#FFFDFB] to-[#FDF8F3] rounded-[2rem] p-1.5 shadow-2xl shadow-[#232E18]/5">
          <div className="bg-[#FFFDFB] rounded-[1.75rem] overflow-hidden border border-[#EADCCF]/40">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              
              {/* Left Column - Value Props */}
              <div className="p-8 md:p-12 lg:p-16 bg-gradient-to-br from-[#F5ECE1]/50 to-[#FFFDFB] relative">
                <div className="relative z-10">
                  <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#232E18] mb-6 leading-tight tracking-tight">
                    <LanguageTransition>{tx(c.title, lang)}</LanguageTransition>
                  </h2>
                  <p className="text-lg md:text-xl text-[#5C554B] mb-10 leading-relaxed">
                    <LanguageTransition className="block">{tx(c.subtitle, lang)}</LanguageTransition>
                  </p>
                  <div className="space-y-5">
                    {c.checks.map((check, i) => (
                      <div key={i} className="flex items-start group">
                        <div className="w-6 h-6 rounded-full bg-[#E67E22]/10 flex items-center justify-center mr-4 flex-shrink-0 mt-0.5 group-hover:bg-[#E67E22]/20 transition-colors duration-300">
                          <Check className="w-3.5 h-3.5 text-[#E67E22] stroke-[2.5]" />
                        </div>
                        <p className="text-[#3A472B] font-medium leading-relaxed"><LanguageTransition className="block">{tx(check, lang)}</LanguageTransition></p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column - Form */}
              <div className="p-8 md:p-12 lg:p-16 bg-[#FFFDFB] flex flex-col justify-center">
                {formState === 'success' ? (
                  /* Success State */
                  <div className="text-center space-y-6 animate-in fade-in duration-500">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#232E18] mb-3">
                        <LanguageTransition>{tx(f.successTitle, lang)}</LanguageTransition>
                      </h3>
                      <p className="text-[#5C554B] leading-relaxed mb-8">
                        <LanguageTransition className="block">{tx(f.successMessage, lang)}</LanguageTransition>
                      </p>
                    </div>
                    <button onClick={resetForm}
                      className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-[#E67E22] bg-[#E67E22]/5 hover:bg-[#E67E22]/10 rounded-xl transition-all duration-300 border border-[#E67E22]/20">
                      <LanguageTransition>{tx(f.newRequest, lang)}</LanguageTransition>
                    </button>
                    <div className="pt-6 border-t border-[#EADCCF]/40">
                      <p className="text-sm text-[#5C554B] mb-4"><LanguageTransition>{tx(f.orContact, lang)}</LanguageTransition></p>
                      <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <a href="https://zalo.me/0981551439" target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#E67E22] hover:bg-[#D97706] rounded-xl transition-all duration-300 shadow-lg shadow-[#E67E22]/25">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          <LanguageTransition>{tx(c.chatZalo, lang)}</LanguageTransition>
                        </a>
                        <a href="tel:0981551439"
                          className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#3F4E2C] hover:bg-[#344024] rounded-xl transition-all duration-300 shadow-lg shadow-black/15">
                          <Phone className="w-4 h-4 mr-2" />
                          0981 551 439
                        </a>
                      </div>
                    </div>
                  </div>
                ) : formState === 'error' ? (
                  /* Error State */
                  <div className="text-center space-y-6 animate-in fade-in duration-500">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center mx-auto">
                      <AlertCircle className="w-10 h-10 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#232E18] mb-3">
                        <LanguageTransition>{tx(f.errorTitle, lang)}</LanguageTransition>
                      </h3>
                      <p className="text-[#5C554B] leading-relaxed mb-8">
                        <LanguageTransition className="block">{tx(f.errorMessage, lang)}</LanguageTransition>
                      </p>
                    </div>
                    <button onClick={resetForm}
                      className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-[#E67E22] hover:bg-[#D97706] rounded-xl transition-all duration-300 shadow-lg shadow-[#E67E22]/25">
                      <LanguageTransition>{tx(f.newRequest, lang)}</LanguageTransition>
                    </button>
                    <div className="pt-6 border-t border-[#EADCCF]/40">
                      <p className="text-sm text-[#5C554B] mb-4"><LanguageTransition>{tx(f.orContact, lang)}</LanguageTransition></p>
                      <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <a href="https://zalo.me/0981551439" target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#E67E22] hover:bg-[#D97706] rounded-xl transition-all duration-300 shadow-lg shadow-[#E67E22]/25">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          <LanguageTransition>{tx(c.chatZalo, lang)}</LanguageTransition>
                        </a>
                        <a href="tel:0981551439"
                          className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#3F4E2C] hover:bg-[#344024] rounded-xl transition-all duration-300 shadow-lg shadow-black/15">
                          <Phone className="w-4 h-4 mr-2" />
                          0981 551 439
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Form State */
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold text-[#232E18] mb-2">
                        <LanguageTransition>{tx(f.title, lang)}</LanguageTransition>
                      </h3>
                      <p className="text-sm text-[#5C554B]">
                        <LanguageTransition>{tx(f.subtitle, lang)}</LanguageTransition>
                      </p>
                    </div>

                    {/* Full Name */}
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-[#232E18]">
                        <LanguageTransition>{tx(f.fullName, lang)}</LanguageTransition> <span className="text-[#E67E22]">*</span>
                      </label>
                      <input type="text" required value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder={tx(f.fullNamePlaceholder, lang)}
                        className="w-full px-4 py-3.5 bg-[#FDF8F3] border border-[#EADCCF] rounded-xl text-[#232E18] placeholder:text-[#A8A095] focus:outline-none focus:border-[#E67E22] focus:ring-2 focus:ring-[#E67E22]/20 transition-all duration-300"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-[#232E18]">
                        <LanguageTransition>{tx(f.phone, lang)}</LanguageTransition> <span className="text-[#E67E22]">*</span>
                      </label>
                      <input type="tel" required value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder={tx(f.phonePlaceholder, lang)}
                        className="w-full px-4 py-3.5 bg-[#FDF8F3] border border-[#EADCCF] rounded-xl text-[#232E18] placeholder:text-[#A8A095] focus:outline-none focus:border-[#E67E22] focus:ring-2 focus:ring-[#E67E22]/20 transition-all duration-300"
                      />
                    </div>

                    {/* Industry */}
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-[#232E18]">
                        <LanguageTransition>{tx(f.industry, lang)}</LanguageTransition>
                      </label>
                      <select value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        className="w-full px-4 py-3.5 bg-[#FDF8F3] border border-[#EADCCF] rounded-xl text-[#232E18] focus:outline-none focus:border-[#E67E22] focus:ring-2 focus:ring-[#E67E22]/20 transition-all duration-300">
                        <option value="">{tx(f.industryPlaceholder, lang)}</option>
                        {f.industryOptions.map((opt, i) => (
                          <option key={i} value={tx(opt, lang)}>{tx(opt, lang)}</option>
                        ))}
                      </select>
                    </div>

                    {/* Product & Quantity Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-[#232E18]">
                          <LanguageTransition>{tx(f.product, lang)}</LanguageTransition>
                        </label>
                        <input type="text" value={formData.product}
                          onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                          placeholder={tx(f.productPlaceholder, lang)}
                          className="w-full px-4 py-3.5 bg-[#FDF8F3] border border-[#EADCCF] rounded-xl text-[#232E18] placeholder:text-[#A8A095] focus:outline-none focus:border-[#E67E22] focus:ring-2 focus:ring-[#E67E22]/20 transition-all duration-300"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-[#232E18]">
                          <LanguageTransition>{tx(f.quantity, lang)}</LanguageTransition>
                        </label>
                        <input type="text" value={formData.quantity}
                          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                          placeholder={tx(f.quantityPlaceholder, lang)}
                          className="w-full px-4 py-3.5 bg-[#FDF8F3] border border-[#EADCCF] rounded-xl text-[#232E18] placeholder:text-[#A8A095] focus:outline-none focus:border-[#E67E22] focus:ring-2 focus:ring-[#E67E22]/20 transition-all duration-300"
                        />
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-[#232E18]">
                        <LanguageTransition>{tx(f.note, lang)}</LanguageTransition>
                      </label>
                      <textarea rows={3} value={formData.note}
                        onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                        placeholder={tx(f.notePlaceholder, lang)}
                        className="w-full px-4 py-3.5 bg-[#FDF8F3] border border-[#EADCCF] rounded-xl text-[#232E18] placeholder:text-[#A8A095] focus:outline-none focus:border-[#E67E22] focus:ring-2 focus:ring-[#E67E22]/20 transition-all duration-300 resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button type="submit" disabled={formState === 'submitting'}
                      className="w-full py-4 px-6 bg-[#E67E22] hover:bg-[#D97706] disabled:bg-[#A8A095] text-white font-bold rounded-xl shadow-lg shadow-[#E67E22]/25 hover:shadow-[#E67E22]/35 transition-all duration-300 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center group">
                      {formState === 'submitting' ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          <LanguageTransition>{tx(f.submitting, lang)}</LanguageTransition>
                        </>
                      ) : (
                        <>
                          <LanguageTransition>{tx(f.submit, lang)}</LanguageTransition>
                          <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </>
                      )}
                    </button>

                    <p className="text-xs text-center text-[#A8A095] pt-2">
                      <span className="text-[#E67E22]">*</span> <LanguageTransition>{tx(f.required, lang)}</LanguageTransition>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
        </MotionReveal>
      </div>
    </section>
  );
}

