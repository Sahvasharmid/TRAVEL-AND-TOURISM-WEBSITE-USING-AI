import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Accommodations from './components/Accommodations';
import DiningSpa from './components/DiningSpa';
import Experiences from './components/Experiences';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import MyBookingsModal from './components/MyBookingsModal';
import { Language, Room } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isManageOpen, setIsManageOpen] = useState(false);

  // Booking pre-filled parameters
  const [checkInParam, setCheckInParam] = useState('');
  const [checkOutParam, setCheckOutParam] = useState('');
  const [adultsParam, setAdultsParam] = useState(2);
  const [childrenParam, setChildrenParam] = useState(1);
  const [selectedRoomParam, setSelectedRoomParam] = useState<Room | null>(null);

  // Synchronize HTML element attributes for RTL and language support
  useEffect(() => {
    const html = document.documentElement;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    html.lang = lang;
    document.title =
      lang === 'en'
        ? 'Almanzil Heritage Resort & Spa | Sharjah UAE'
        : 'منتجع المنزل التراثي الفاخر | الشارقة، الإمارات العربية المتحدة';
  }, [lang]);

  // Handle general Booking widget submit
  const handleQuickBook = (checkIn: string, checkOut: string, adults: number, children: number) => {
    setCheckInParam(checkIn);
    setCheckOutParam(checkOut);
    setAdultsParam(adults);
    setChildrenParam(children);
    setSelectedRoomParam(null);
    setIsBookingOpen(true);
  };

  // Handle clicking "Book Room" inside rooms list
  const handleBookRoom = (room: Room) => {
    // Generate default dates if not set yet
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    
    const future = new Date();
    future.setDate(today.getDate() + 4);
    const futureStr = future.toISOString().split('T')[0];

    setCheckInParam(todayStr);
    setCheckOutParam(futureStr);
    setAdultsParam(2);
    setChildrenParam(1);
    setSelectedRoomParam(room);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-gold-50 text-gold-950 font-sans selection:bg-gold-200 selection:text-gold-950">
      {/* Navigation Header */}
      <Header
        lang={lang}
        setLang={setLang}
        onBookClick={() => {
          setSelectedRoomParam(null);
          setIsBookingOpen(true);
        }}
        onManageClick={() => setIsManageOpen(true)}
      />

      {/* Hero Section & Quick Booking Widget */}
      <Hero
        lang={lang}
        onBookClick={handleQuickBook}
        onManageClick={() => setIsManageOpen(true)}
      />

      {/* Main Sections */}
      <main className="relative z-20">
        {/* Accommodations / Rooms & Suites listing */}
        <Accommodations lang={lang} onBookRoom={handleBookRoom} />

        {/* Culinary venues & Wellness/Spa offerings */}
        <DiningSpa lang={lang} />

        {/* Experiences / Desert Activities */}
        <Experiences lang={lang} />
      </main>

      {/* Footer / Location & Contact Form */}
      <Footer lang={lang} />

      {/* Immersive 5-Step Booking Flow Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        lang={lang}
        initialCheckIn={checkInParam}
        initialCheckOut={checkOutParam}
        initialAdults={adultsParam}
        initialChildren={childrenParam}
      />

      {/* "My Bookings" Reservation Retrieval, Modify & Cancel Portal */}
      <MyBookingsModal
        isOpen={isManageOpen}
        onClose={() => setIsManageOpen(false)}
        lang={lang}
      />
    </div>
  );
}
