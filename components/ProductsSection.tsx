'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useLanguage, tx } from '@/lib/i18n/context';
import { products, type Product } from '@/lib/products';
import { requestProductQuote } from '@/lib/product-quote';
import LanguageTransition from './LanguageTransition';
import MotionReveal from './MotionReveal';
import ProductDetailModal from './ProductDetailModal';

export default function ProductsSection() {
  const { lang, t } = useLanguage();
  const content = t.products;
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleClose = useCallback(() => setSelectedProduct(null), []);
  const handleRequestQuote = useCallback((product: Product) => {
    setSelectedProduct(null);
    requestProductQuote({
      productName: tx(product.name, lang),
      ...(product.model ? { model: product.model } : {}),
    });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [lang]);

  return (
    <section id="san-pham" className="scroll-mt-20 bg-[#F9EFE6] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="mx-auto mb-12 max-w-4xl text-center md:mb-14">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#E67E22]">
              <LanguageTransition>{tx(content.eyebrow, lang)}</LanguageTransition>
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#232E18] sm:text-4xl lg:text-5xl">
              <LanguageTransition>{tx(content.title, lang)}</LanguageTransition>
            </h2>
            <p className="mx-auto mt-5 max-w-[70ch] text-[15px] leading-7 text-[#5C554B] sm:text-base sm:leading-8">
              <LanguageTransition className="block">{tx(content.intro, lang)}</LanguageTransition>
            </p>
          </div>
        </MotionReveal>

        <MotionReveal stagger>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {products.map((product, index) => (
              <motion.button
                key={product.number}
                type="button"
                aria-haspopup="dialog"
                aria-label={`${tx(product.name, lang)} — ${tx(content.viewSpecifications, lang)}`}
                onClick={() => setSelectedProduct(product)}
                className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-stone-200/80 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E67E22]/40 hover:shadow-lg hover:shadow-[#E67E22]/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22]"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                <div className="w-full bg-white p-4">
                  <div className="relative aspect-square overflow-hidden bg-white">
                    <Image
                      src={product.image}
                      alt={tx(product.name, lang)}
                      fill
                      sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
                      loading={index < 4 ? 'eager' : 'lazy'}
                      className="object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                    {product.hasCertificate && (
                      <span className="absolute left-2 top-2 rounded-full border border-emerald-200 bg-emerald-50/95 px-2.5 py-1 text-[10px] font-bold text-emerald-800 shadow-sm">
                        {tx(content.certificate, lang)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex w-full flex-1 flex-col p-4 pt-1 sm:p-5 sm:pt-1">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-[0.12em] text-[#E67E22]">
                      {product.number}
                    </span>
                    {product.label && (
                      <span className="rounded-full bg-[#E67E22]/10 px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#B85B10]">
                        {product.label}
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold leading-6 text-[#232E18] sm:text-base">
                    {tx(product.name, lang)}
                  </h3>
                  {product.model && (
                    <p className="mt-2 text-xs leading-5 text-[#5C554B] sm:text-sm">
                      <span className="font-semibold">{tx(content.modelLabel, lang)}:</span>{' '}
                      {product.model}
                    </p>
                  )}
                  <ul className="mt-3 space-y-1.5 text-xs leading-5 text-[#5C554B] sm:text-sm">
                    {product.highlights.map((highlight, index) => (
                      <li key={`${product.number}-highlight-${index}`} className="line-clamp-2">
                        {tx(highlight, lang)}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center pt-4 text-xs font-semibold text-[#B85B10] transition-colors group-hover:text-[#E67E22] sm:text-sm">
                    {tx(content.viewSpecifications, lang)}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </MotionReveal>
      </div>
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={handleClose}
          onRequestQuote={handleRequestQuote}
        />
      )}
    </section>
  );
}
