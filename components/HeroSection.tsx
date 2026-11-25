'use client';

import { useState, useEffect } from 'react';
import { Phone, ChevronLeft, ChevronRight } from 'lucide-react';

const carouselImages = [
  { caption: 'Thăm nhà máy IFE (快意电梯)' },
  { caption: 'Kiểm tra chất lượng sản phẩm' },
  { caption: 'Dây chuyền sản xuất hiện đại' },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);

  return (
    <section className="relative bg-gradient-to-b from-white to-gray-50 py-16 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#F5F2EB] border border-[#E67E22]/20">
              <span className="text-sm font-semibold text-[#3F4E2C] tracking-wide uppercase">YUNA VIỆT NAM</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1E293B] leading-tight">
              Thu mua & cung ứng hàng hóa từ <span className="text-[#E67E22]">Trung Quốc</span>
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-lg md:text-xl font-medium text-[#3F4E2C]">
              <span>Một đầu mối</span><span className="text-[#E67E22]">•</span>
              <span>Đa ngành hàng</span><span className="text-[#E67E22]">•</span>
              <span>Trọn chuỗi cung ứng</span>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nguồn tận gốc, giá tại xưởng. Yuna đồng hành từ tìm nguồn, đặt hàng, kiểm hàng đến vận chuyển, thông quan và giao hàng về kho tại Việt Nam.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#lien-he" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-[#E67E22] rounded-xl hover:bg-[#D97706] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Đăng ký nhận báo giá
              </a>
              <a href="tel:0981551439" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-[#E67E22] bg-white border-2 border-[#E67E22] rounded-xl hover:bg-[#E67E22] hover:text-white transition-all shadow-sm">
                <Phone className="w-5 h-5 mr-2" />Gọi ngay
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              {carouselImages.map((image, index) => (
                <div key={index} className={`absolute inset-0 transition-opacity duration-700 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="w-full h-full bg-gradient-to-br from-[#3F4E2C] to-[#1E293B] flex items-center justify-center">
                    <svg className="w-32 h-32 text-white/20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 00-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z"/>
                    </svg>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                    <p className="text-white text-sm font-medium">{image.caption}</p>
                  </div>
                </div>
              ))}
              <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center transition-all" aria-label="Previous">
                <ChevronLeft className="w-6 h-6 text-gray-800" />
              </button>
              <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center transition-all" aria-label="Next">
                <ChevronRight className="w-6 h-6 text-gray-800" />
              </button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {carouselImages.map((_, index) => (
                  <button key={index} onClick={() => setCurrentSlide(index)} className={`w-2 h-2 rounded-full transition-all ${index === currentSlide ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/75'}`} aria-label={`Slide ${index + 1}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
