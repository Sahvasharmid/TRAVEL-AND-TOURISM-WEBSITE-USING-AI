import React, { useState } from 'react';
import { Calendar, Users, ChevronDown, Sparkles, Shield, Compass, Heart } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';
import heroBg from '../assets/images/almanzil_resort_hero_1784557311564.jpg';

interface HeroProps {
  lang: Language;
  onBookClick: (checkIn: string, checkOut: string, adults: number, children: number) => void;
  onManageClick: () => void;
}

export default function Hero({ lang, onBookClick, onManageClick }: HeroProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  // Format today's date and 4 days later as defaults
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getFutureDate = (daysAhead: number) => {
    const today = new Date();
    today.setDate(today.getDate() + daysAhead);
    return today.toISOString().split('T')[0];
  };

  const [checkIn, setCheckIn] = useState(getTodayDate());
  const [checkOut, setCheckOut] = useState(getFutureDate(4));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(1);
  const [showGuestDropdown, setShowGuestDropdown] = useState(false);

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onBookClick(checkIn, checkOut, adults, children);
  };

  const formattedDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString(lang === 'en' ? 'en-US' : 'ar-AE', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <section id="hero-section" className="relative min-h-screen bg-gold-50 flex flex-col justify-between pt-24 pb-12 overflow-hidden border-b border-gold-900/10">
      
      {/* Split Hero layout */}
      <div className="absolute inset-0 flex flex-col lg:flex-row z-0">
        {/* Left Column (Light sand block) */}
        <div className="w-full lg:w-1/2 bg-gold-100 flex flex-col justify-center px-6 sm:px-12 lg:px-16 pt-16 pb-20 lg:py-12 border-r border-gold-900/5" />
        {/* Right Column (Hero image block) */}
        <div className="w-full lg:w-1/2 relative bg-gold-200 overflow-hidden min-h-[300px] lg:min-h-0">
          <img
            src={heroBg}
            alt="Almanzil Luxury Desert Resort Background"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover filter brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gold-900/40 via-transparent to-transparent" />
          <div className="absolute bottom-6 right-6 text-white text-[10px] uppercase tracking-widest font-mono bg-gold-900/40 px-3 py-1 backdrop-blur-xs">
            {lang === 'en' ? 'Windtower Heritage View' : 'إطلالة أبراج الرياح التراثية'}
          </div>
        </div>
      </div>

      {/* Content wrapper overlying split screen */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-between">
        
        {/* Upper content - aligns on the left column in lg screens */}
        <div className="w-full lg:w-[45%] flex flex-col items-start text-left rtl:items-start rtl:text-right pt-6 lg:pt-16 pb-12">
          
          {/* Animated Badge */}
          <div className="mb-6 inline-flex items-center space-x-2 rtl:space-x-reverse px-3 py-1 bg-gold-300/15 border border-gold-300/35 text-gold-300 rounded-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="text-[10px] tracking-[0.2em] font-sans font-bold uppercase">
              {lang === 'en' ? 'Authentic Emirati Heritage & Luxury' : 'التراث الإماراتي الأصيل والفخامة المطلقة'}
            </span>
          </div>

          {/* Dynamic Title - Playfair Serif font */}
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] mb-6 italic text-gold-900">
            {t.tagline}
          </h1>

          {/* Subtitle */}
          <p className="font-sans text-xs sm:text-sm text-gold-700/90 leading-relaxed mb-8 max-w-md">
            {t.subtagline}
          </p>

          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-gold-900/30"></div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold-700">{lang === 'en' ? 'EST. 1998' : 'تأسس عام ١٩٩٨'}</span>
          </div>
        </div>

        {/* Quick Booking Widget Area (floats elegantly or spans full width in containment) */}
        <div className="w-full transition-all duration-300 pt-6">
          <form
            onSubmit={handleBookSubmit}
            className="bg-white text-gold-900 shadow-2xl p-6 lg:p-8 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-6 items-center border border-gold-900/5 relative z-30"
          >
            {/* Check-In block */}
            <div className="flex flex-col gap-1.5 text-left rtl:text-right border-b md:border-b-0 md:border-r rtl:md:border-r-0 rtl:md:border-l border-gold-900/10 pb-3 md:pb-0 md:pr-4 rtl:md:pr-0 rtl:md:pl-4">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold-500 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> {t.checkIn}
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                min={getTodayDate()}
                className="block w-full bg-transparent border-0 p-0 text-sm font-semibold focus:ring-0 text-gold-900 cursor-pointer focus:outline-none"
              />
            </div>

            {/* Check-Out block */}
            <div className="flex flex-col gap-1.5 text-left rtl:text-right border-b md:border-b-0 md:border-r rtl:md:border-r-0 rtl:md:border-l border-gold-900/10 pb-3 md:pb-0 md:pr-4 rtl:md:pr-0 rtl:md:pl-4">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold-500 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> {t.checkOut}
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                min={checkIn || getTodayDate()}
                className="block w-full bg-transparent border-0 p-0 text-sm font-semibold focus:ring-0 text-gold-900 cursor-pointer focus:outline-none"
              />
            </div>

            {/* Guests block */}
            <div className="flex flex-col gap-1.5 text-left rtl:text-right relative cursor-pointer border-b md:border-b-0 md:border-r rtl:md:border-r-0 rtl:md:border-l border-gold-900/10 pb-3 md:pb-0 md:pr-4 rtl:md:pr-0 rtl:md:pl-4" onClick={() => setShowGuestDropdown(!showGuestDropdown)}>
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold-500 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> {t.guests}
              </label>
              <div className="flex items-center justify-between text-sm font-semibold text-gold-900">
                <span>
                  {adults} {t.adults}, {children} {t.children}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-gold-300" />
              </div>

              {/* Guest selection floating dropdown */}
              {showGuestDropdown && (
                <div className="absolute top-full left-0 right-0 mt-3 bg-white border border-gold-900/10 shadow-2xl p-5 text-gold-900 z-50 text-xs font-sans space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">{t.adults}</p>
                      <p className="text-[10px] text-gold-500">{lang === 'en' ? 'Ages 12+' : 'سن 12 وما فوق'}</p>
                    </div>
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setAdults(Math.max(1, adults - 1)); }}
                        className="w-7 h-7 flex items-center justify-center border border-gold-900/10 text-gold-900 hover:bg-gold-50 text-sm"
                      >
                        -
                      </button>
                      <span className="font-semibold text-sm w-4 text-center">{adults}</span>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setAdults(Math.min(6, adults + 1)); }}
                        className="w-7 h-7 flex items-center justify-center border border-gold-900/10 text-gold-900 hover:bg-gold-50 text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">{t.children}</p>
                      <p className="text-[10px] text-gold-500">{lang === 'en' ? 'Ages 0-11' : 'سن 0-11 سنة'}</p>
                    </div>
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setChildren(Math.max(0, children - 1)); }}
                        className="w-7 h-7 flex items-center justify-center border border-gold-900/10 text-gold-900 hover:bg-gold-50 text-sm"
                      >
                        -
                      </button>
                      <span className="font-semibold text-sm w-4 text-center">{children}</span>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setChildren(Math.min(4, children + 1)); }}
                        className="w-7 h-7 flex items-center justify-center border border-gold-900/10 text-gold-900 hover:bg-gold-50 text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setShowGuestDropdown(false); }}
                    className="w-full py-2 bg-gold-900 text-white font-semibold tracking-widest uppercase text-[10px]"
                  >
                    {lang === 'en' ? 'Apply' : 'تطبيق'}
                  </button>
                </div>
              )}
            </div>

            {/* Quick Links / Manage reservation button inside widget */}
            <div className="hidden lg:flex flex-col gap-1.5 text-left rtl:text-right border-r rtl:border-r-0 rtl:border-l border-gold-900/10 pr-4 rtl:pr-0 rtl:pl-4">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold-500">{lang === 'en' ? 'Manage' : 'إدارة'}</span>
              <button
                type="button"
                onClick={onManageClick}
                className="text-xs font-semibold text-gold-900 hover:text-gold-300 transition-colors uppercase text-left rtl:text-right cursor-pointer"
              >
                {t.btnModifyRes}
              </button>
            </div>

            {/* Book Button */}
            <button
              type="submit"
              className="w-full h-full py-4 bg-gold-300 hover:brightness-105 text-white font-sans text-xs font-bold tracking-[0.2em] transition-all cursor-pointer uppercase shadow-lg md:col-span-4 lg:col-span-1"
            >
              {t.btnBookYourStay}
            </button>
          </form>

          {/* Highlights beneath widget */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-[10px] tracking-[0.2em] uppercase font-bold text-gold-700/80 font-sans border-t border-gold-900/10 pt-6">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <Compass className="w-3.5 h-3.5 text-gold-300" />
              <span>{t.cuisine}</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <Shield className="w-3.5 h-3.5 text-gold-300" />
              <span>{t.spa}</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <Compass className="w-3.5 h-3.5 text-gold-300" />
              <span>{t.pool}</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <Heart className="w-3.5 h-3.5 text-gold-300" />
              <span>{t.wifi}</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
