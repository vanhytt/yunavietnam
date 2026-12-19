'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { useLanguage, tx } from '@/lib/i18n/context';
import type { Product } from '@/lib/products';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onRequestQuote: (product: Product) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onRequestQuote,
}: ProductDetailModalProps) {
  const { lang, t } = useLanguage();
  const content = t.products;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const productImages = product.image
    ? [product.image, ...(product.additionalImages ?? [])]
    : [];
  const activeImage = productImages[activeImageIndex];

  useEffect(() => {
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not(:disabled), a[href], input:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171812]/65 p-3 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`product-title-${product.number}`}
        className="relative grid max-h-[92vh] w-full max-w-6xl grid-cols-1 overflow-y-auto rounded-3xl bg-[#FFFDFB] shadow-2xl shadow-black/25 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={tx(content.close, lang)}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white/95 text-[#3F4E2C] shadow-sm transition hover:border-[#E67E22]/40 hover:text-[#E67E22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22]"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>

        <div className="border-b border-[#EADCCF]/70 bg-[#F9EFE6]/55 p-5 sm:p-8 lg:border-b-0 lg:border-r">
          <div className="relative aspect-square rounded-2xl border border-[#EADCCF] bg-white p-6 sm:p-8">
            {activeImage ? (
              <div className="relative h-full w-full">
                <Image
                  src={activeImage}
                  alt={tx(product.name, lang)}
                  fill
                  sizes="(max-width: 1023px) 90vw, 40vw"
                  className="object-contain"
                />
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 bg-[#F9EFE6]/45 px-5 text-center">
                <span className="text-lg font-bold text-[#3F4E2C]">
                  {tx(product.name, lang)}
                </span>
                <span className="text-sm leading-6 text-[#6A6258]">
                  {tx(content.imageComingSoon, lang)}
                </span>
              </div>
            )}
          </div>
          {productImages.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
              {productImages.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  aria-label={tx(content.productImage, lang).replace('{number}', String(index + 1))}
                  aria-pressed={activeImageIndex === index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`relative aspect-square w-16 shrink-0 overflow-hidden rounded-lg border bg-white p-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22] ${
                    activeImageIndex === index ? 'border-[#E67E22]' : 'border-[#EADCCF]'
                  }`}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-contain p-1"
                  />
                </button>
              ))}
            </div>
          )}
          <div className="mt-5 space-y-3">
            {product.model && (
              <p className="text-sm text-[#5C554B]">
                <span className="font-semibold">{tx(content.modelLabel, lang)}:</span>{' '}
                <span className="font-bold text-[#232E18]">{product.model}</span>
              </p>
            )}
            {product.label && (
              <span className="inline-flex rounded-full bg-[#E67E22]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#B85B10]">
                {product.label}
              </span>
            )}
            {product.hasCertificate && (
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {tx(content.certificateFull, lang)}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col p-5 sm:p-8 lg:p-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#E67E22]">
            {product.number}
          </p>
          <h2
            id={`product-title-${product.number}`}
            className="max-w-[22ch] pr-10 text-2xl font-bold leading-tight tracking-tight text-[#232E18] sm:text-3xl"
          >
            {tx(product.name, lang)}
          </h2>
          {!product.hasDealerPrice && (
            <p className="mt-4 text-sm text-[#4D4A43]">
              <span className="font-semibold">{tx(content.priceLabel, lang)}:</span>{' '}
              {tx(product.price, lang)}
            </p>
          )}
          <ul className="mt-6 space-y-3 text-sm leading-6 text-[#4D4A43] sm:text-[15px] sm:leading-7">
            {product.specs.map((spec, index) => (
              <li key={`${product.number}-${index}`} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#E67E22]"
                />
                <span>{tx(spec, lang)}</span>
              </li>
            ))}
          </ul>
          {product.hasDealerPrice && (
            <p className="mt-4 text-xs leading-5 text-[#6A6258]">
              {tx(content.dealerPriceNote, lang)}
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 border-t border-[#EADCCF]/70 pt-6 sm:flex-row">
            <button
              type="button"
              onClick={() => onRequestQuote(product)}
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-xl bg-[#E67E22] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#E67E22]/20 transition hover:bg-[#D97706] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22]"
            >
              {tx(content.requestQuote, lang)}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#EADCCF] bg-white px-6 py-3 text-sm font-semibold text-[#3F4E2C] transition hover:border-[#E67E22]/50 hover:text-[#E67E22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E67E22]"
            >
              {tx(content.close, lang)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
