import React, { useState, useEffect } from 'react';
import { X, Calendar, Users, ChevronRight, ChevronLeft, Check, Sparkles, User, Info, Receipt, Smartphone } from 'lucide-react';
import { Room, AddOn, Booking, Language } from '../types';
import { ROOMS, ADD_ONS, TRANSLATIONS } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialAdults?: number;
  initialChildren?: number;
}

export default function BookingModal({
  isOpen,
  onClose,
  lang,
  initialCheckIn = '',
  initialCheckOut = '',
  initialAdults = 2,
  initialChildren = 1,
}: BookingModalProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  const [step, setStep] = useState(1);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [adults, setAdults] = useState(initialAdults);
  const [children, setChildren] = useState(initialChildren);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  
  // Guest Details
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Confirmation state
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // Initialize values when modal opens
  useEffect(() => {
    if (isOpen) {
      if (initialCheckIn) setCheckIn(initialCheckIn);
      if (initialCheckOut) setCheckOut(initialCheckOut);
      setAdults(initialAdults);
      setChildren(initialChildren);
      setStep(1);
      setSelectedRoom(null);
      setSelectedAddOns([]);
      setFullName('');
      setEmail('');
      setPhone('');
      setSpecialRequests('');
      setConfirmedBooking(null);
    }
  }, [isOpen, initialCheckIn, initialCheckOut, initialAdults, initialChildren]);

  if (!isOpen) return null;

  // Calculations
  const calculateNights = () => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const nights = calculateNights();
  const roomPricePerNight = selectedRoom ? selectedRoom.pricePerNight : 0;
  const roomTotal = roomPricePerNight * nights;

  // Addons Total
  const calculateAddOnsTotal = () => {
    let total = 0;
    selectedAddOns.forEach((addonId) => {
      const addon = ADD_ONS.find((a) => a.id === addonId);
      if (addon) {
        if (addon.perPerson) {
          total += addon.price * (adults + children);
        } else {
          total += addon.price;
        }
      }
    });
    return total;
  };

  const addOnsTotal = calculateAddOnsTotal();
  const subtotalBeforeFees = roomTotal + addOnsTotal;

  // Taxes and Fees
  const municipalityFee = Math.round(subtotalBeforeFees * 0.07);
  const serviceCharge = Math.round(subtotalBeforeFees * 0.10);
  const tourismDirham = nights * 20; // AED 20 per night
  const vat = Math.round((subtotalBeforeFees + municipalityFee + serviceCharge) * 0.05);

  const grandTotal = subtotalBeforeFees + municipalityFee + serviceCharge + tourismDirham + vat;

  const handleAddOnToggle = (id: string) => {
    if (selectedAddOns.includes(id)) {
      setSelectedAddOns(selectedAddOns.filter((item) => item !== id));
    } else {
      setSelectedAddOns([...selectedAddOns, id]);
    }
  };

  // Submission
  const handleConfirmBooking = () => {
    if (!selectedRoom || !fullName || !email || !phone) return;

    // Generate unique reservation reference
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const bookingRef = `AMZ-2026-${randomNum}`;

    const newBooking: Booking = {
      id: bookingRef,
      room: selectedRoom,
      checkIn,
      checkOut,
      guests: { adults, children },
      guestDetails: { fullName, email, phone, specialRequests },
      addOns: selectedAddOns,
      nights,
      roomTotal,
      addOnsTotal,
      feesAndTaxes: {
        municipalityFee,
        serviceCharge,
        tourismDirham,
        vat,
      },
      grandTotal,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage
    const existingBookingsStr = localStorage.getItem('almanzil_bookings') || '[]';
    const existingBookings = JSON.parse(existingBookingsStr);
    existingBookings.push(newBooking);
    localStorage.setItem('almanzil_bookings', JSON.stringify(existingBookings));

    setConfirmedBooking(newBooking);
  };

  const stepsIndicators = [
    { label: t.step1, icon: Calendar },
    { label: t.step2, icon: Check },
    { label: t.step3, icon: Sparkles },
    { label: t.step4, icon: User },
    { label: t.step5, icon: Receipt },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="bg-gold-50 text-gold-950 w-full max-w-5xl rounded-lg shadow-2xl overflow-hidden border border-gold-200/60 max-h-[92vh] flex flex-col relative animate-fade-in">
        
        {/* Header bar */}
        <div className="bg-gold-950 text-gold-100 px-6 py-4 flex items-center justify-between border-b border-gold-900">
          <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
            <span className="font-serif text-lg font-bold tracking-wider uppercase">{t.bookStayTitle}</span>
          </div>
          <button
            onClick={onClose}
            className="text-gold-300 hover:text-gold-100 p-1.5 hover:bg-gold-900/50 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar steps */}
        {!confirmedBooking && (
          <div className="bg-gold-100 border-b border-gold-200 py-3 px-4 sm:px-6 hidden sm:block">
            <div className="flex items-center justify-between max-w-3xl mx-auto">
              {stepsIndicators.map((s, idx) => {
                const stepNum = idx + 1;
                const Icon = s.icon;
                const isActive = step === stepNum;
                const isCompleted = step > stepNum;

                return (
                  <React.Fragment key={idx}>
                    <div className="flex flex-col items-center space-y-1 relative z-10 flex-1">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold font-sans transition-all duration-300 ${
                          isActive
                            ? 'bg-gold-500 text-white ring-4 ring-gold-200'
                            : isCompleted
                            ? 'bg-gold-900 text-gold-100'
                            : 'bg-gold-200 text-gold-600 border border-gold-300'
                        }`}
                      >
                        {isCompleted ? <Check className="w-4 h-4" /> : stepNum}
                      </div>
                      <span
                        className={`text-[10px] font-medium uppercase tracking-wider text-center font-sans ${
                          isActive ? 'text-gold-900 font-bold' : 'text-gold-600'
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                    {idx < stepsIndicators.length - 1 && (
                      <div className="flex-1 h-[2px] bg-gold-200 mx-2 relative top-[-10px] min-w-[20px]">
                        <div
                          className="h-full bg-gold-500 transition-all duration-500"
                          style={{ width: step > stepNum ? '100%' : '0%' }}
                        />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}

        {/* Dynamic Modal Body with custom scrollbar */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          
          {confirmedBooking ? (
            /* ==================================================== */
            /* SUCCESS CONFIRMATION SCREEN                         */
            /* ==================================================== */
            <div className="max-w-2xl mx-auto text-center py-8 space-y-6 animate-scale-up">
              <div className="w-20 h-20 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto border-2 border-green-200 shadow-inner">
                <Check className="w-10 h-10 animate-bounce" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gold-900">
                  {t.bookingSuccess}
                </h3>
                <p className="font-sans text-sm text-gold-700 leading-relaxed max-w-md mx-auto">
                  {t.bookingSuccessSub}
                </p>
              </div>

              {/* Receipt styled Ticket */}
              <div className="bg-white border border-gold-200 rounded-lg shadow-lg p-6 text-left rtl:text-right font-sans relative overflow-hidden max-w-lg mx-auto">
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-gold-400 to-gold-600" />
                
                {/* Coupon border details */}
                <div className="border-b border-dashed border-gold-200 pb-4 mb-4">
                  <div className="flex items-center justify-between text-xs text-gold-500 uppercase tracking-widest font-semibold">
                    <span>{t.hotelName} {t.hotelSub}</span>
                    <span>{new Date(confirmedBooking.createdAt).toLocaleDateString(lang === 'en' ? 'en-US' : 'ar-AE')}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs mb-4">
                  <div>
                    <span className="block text-[10px] text-gold-500 uppercase tracking-wider font-bold">{t.bookingRef}</span>
                    <span className="text-base font-bold text-gold-950 font-mono tracking-wider">{confirmedBooking.id}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-gold-500 uppercase tracking-wider font-bold">{t.fullName}</span>
                    <span className="text-sm font-semibold text-gold-900">{confirmedBooking.guestDetails.fullName}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-gold-500 uppercase tracking-wider font-bold">{t.roomSelected}</span>
                    <span className="text-sm font-semibold text-gold-900">
                      {lang === 'en' ? confirmedBooking.room.nameEn : confirmedBooking.room.nameAr}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-gold-500 uppercase tracking-wider font-bold">{t.stayDuration}</span>
                    <span className="text-sm font-semibold text-gold-900">
                      {confirmedBooking.nights} {confirmedBooking.nights === 1 ? t.night : t.nights}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-gold-500 uppercase tracking-wider font-bold">{t.dates}</span>
                    <span className="text-sm font-semibold text-gold-900">
                      {confirmedBooking.checkIn} — {confirmedBooking.checkOut}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-gold-500 uppercase tracking-wider font-bold">{t.guestsCount}</span>
                    <span className="text-sm font-semibold text-gold-900">
                      {confirmedBooking.guests.adults} {t.adults}, {confirmedBooking.guests.children} {t.children}
                    </span>
                  </div>
                </div>

                <div className="border-t border-dashed border-gold-200 pt-4 mt-4 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest font-bold text-gold-600">{t.grandTotal}</span>
                  <span className="text-xl font-bold text-gold-900 font-serif">
                    {confirmedBooking.grandTotal.toLocaleString()} {t.currency}
                  </span>
                </div>
              </div>

              <p className="text-xs text-gold-500 max-w-sm mx-auto">
                {t.pleaseKeepRef}
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-sm border border-gold-300 text-gold-800 font-semibold tracking-wider uppercase text-xs hover:bg-gold-100 transition-all cursor-pointer"
                >
                  {t.btnPrint}
                </button>
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-sm bg-gold-900 text-gold-100 font-semibold tracking-wider uppercase text-xs hover:bg-gold-950 transition-all cursor-pointer"
                >
                  {t.btnClose}
                </button>
              </div>

            </div>
          ) : (
            /* ==================================================== */
            /* WIZARD STEPS CONTENT                                 */
            /* ==================================================== */
            <div>
              {/* Step 1: Dates & Guests selection */}
              {step === 1 && (
                <div className="max-w-xl mx-auto space-y-6">
                  <div className="text-center">
                    <h4 className="font-serif text-xl font-bold text-gold-900">{lang === 'en' ? 'When will you arrive?' : 'متى ستشرفنا بالوصول؟'}</h4>
                    <p className="text-xs text-gold-500">{lang === 'en' ? 'Secure your luxury heritage reservation' : 'احجز ملاذك الآمن والتاريخي الفاخر'}</p>
                  </div>

                  <div className="bg-white border border-gold-200 rounded-lg p-6 shadow-sm space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gold-600 mb-1.5">{t.checkIn}</label>
                        <input
                          type="date"
                          value={checkIn}
                          min={new Date().toISOString().split('T')[0]}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="w-full p-2.5 border border-gold-200 rounded-sm text-sm focus:ring-1 focus:ring-gold-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gold-600 mb-1.5">{t.checkOut}</label>
                        <input
                          type="date"
                          value={checkOut}
                          min={checkIn || new Date().toISOString().split('T')[0]}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="w-full p-2.5 border border-gold-200 rounded-sm text-sm focus:ring-1 focus:ring-gold-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gold-600 mb-1.5">{t.adults}</label>
                        <select
                          value={adults}
                          onChange={(e) => setAdults(Number(e.target.value))}
                          className="w-full p-2.5 border border-gold-200 rounded-sm text-sm bg-white focus:outline-none"
                        >
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <option key={n} value={n}>{n}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gold-600 mb-1.5">{t.children}</label>
                        <select
                          value={children}
                          onChange={(e) => setChildren(Number(e.target.value))}
                          className="w-full p-2.5 border border-gold-200 rounded-sm text-sm bg-white focus:outline-none"
                        >
                          {[0, 1, 2, 3, 4].map((n) => (
                            <option key={n} value={n}>{n}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {checkIn && checkOut && (
                      <div className="bg-gold-100 border border-gold-200/50 rounded p-3 text-center text-xs font-medium text-gold-800">
                        {lang === 'en' ? 'Calculated stay duration: ' : 'مدة الإقامة المحسوبة: '}
                        <strong className="text-gold-950">{nights} {nights === 1 ? t.night : t.nights}</strong>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 2: Room Selection */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h4 className="font-serif text-xl font-bold text-gold-900">{t.secAccommodationsTitle}</h4>
                    <p className="text-xs text-gold-500 max-w-md mx-auto">{t.secAccommodationsSub}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {ROOMS.map((room) => {
                      const isSelected = selectedRoom?.id === room.id;
                      return (
                        <div
                          key={room.id}
                          className={`bg-white border rounded-lg overflow-hidden shadow-sm flex flex-col transition-all duration-300 ${
                            isSelected ? 'ring-2 ring-gold-500 border-transparent scale-101' : 'border-gold-200 hover:border-gold-300'
                          }`}
                        >
                          <div className="h-48 relative">
                            <img
                              src={room.image}
                              alt={lang === 'en' ? room.nameEn : room.nameAr}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-3 right-3 bg-gold-950/80 backdrop-blur-sm text-gold-100 py-1 px-2.5 text-xs font-semibold rounded-sm font-mono uppercase tracking-wider">
                              {room.pricePerNight} {t.currency} / {t.night}
                            </div>
                          </div>

                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div>
                              <h5 className="font-serif text-lg font-bold text-gold-900">
                                {lang === 'en' ? room.nameEn : room.nameAr}
                              </h5>
                              <p className="text-xs text-gold-600 line-clamp-3 mt-1.5 leading-relaxed">
                                {lang === 'en' ? room.descriptionEn : room.descriptionAr}
                              </p>

                              <div className="grid grid-cols-2 gap-2 text-[11px] text-gold-500 pt-3 border-t border-gold-100 mt-3 font-sans">
                                <div><strong>{t.sqm}:</strong> {room.size} {t.sqm}</div>
                                <div><strong>{t.capacity}:</strong> {room.capacityAdults} {t.adults}</div>
                                <div><strong>{t.view}:</strong> {lang === 'en' ? room.viewEn : room.viewAr}</div>
                                <div><strong>{t.bed}:</strong> {lang === 'en' ? room.bedEn : room.bedAr}</div>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => setSelectedRoom(room)}
                              className={`w-full py-2.5 rounded-sm font-semibold tracking-wider text-xs uppercase cursor-pointer transition-all duration-300 ${
                                isSelected
                                  ? 'bg-gold-500 text-white'
                                  : 'bg-gold-100 text-gold-800 hover:bg-gold-200'
                              }`}
                            >
                              {isSelected ? t.btnSelected : t.btnSelectRoom}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 3: Enhancements (Add-ons) */}
              {step === 3 && (
                <div className="max-w-2xl mx-auto space-y-6">
                  <div className="text-center">
                    <h4 className="font-serif text-xl font-bold text-gold-900">{t.addMoreExperiences}</h4>
                    <p className="text-xs text-gold-500">{lang === 'en' ? 'Add bespoke heritage sessions or local desert dining' : 'أضف جلسات تراثية مخصصة وعشاء بدوي ساحر لإقامتك'}</p>
                  </div>

                  <div className="space-y-4">
                    {ADD_ONS.map((addon) => {
                      const isChecked = selectedAddOns.includes(addon.id);
                      return (
                        <div
                          key={addon.id}
                          onClick={() => handleAddOnToggle(addon.id)}
                          className={`bg-white border rounded-lg p-4 flex items-start space-x-4 rtl:space-x-reverse cursor-pointer shadow-sm transition-all duration-300 ${
                            isChecked ? 'border-gold-500 bg-gold-100/10' : 'border-gold-200 hover:border-gold-300'
                          }`}
                        >
                          <div className="pt-1">
                            <div
                              className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                                isChecked ? 'bg-gold-500 border-gold-500 text-white' : 'border-gold-300'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h5 className="font-serif text-sm font-bold text-gold-900">
                                {lang === 'en' ? addon.nameEn : addon.nameAr}
                              </h5>
                              <span className="font-semibold text-xs text-gold-700 font-mono shrink-0">
                                +{addon.price} {t.currency} {addon.perPerson ? `(${lang === 'en' ? 'per guest' : 'للشخص'})` : ''}
                              </span>
                            </div>
                            <p className="text-xs text-gold-500 mt-1 leading-relaxed">
                              {lang === 'en' ? addon.descriptionEn : addon.descriptionAr}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 4: Guest Details Form */}
              {step === 4 && (
                <div className="max-w-lg mx-auto space-y-6">
                  <div className="text-center">
                    <h4 className="font-serif text-xl font-bold text-gold-900">{t.personalDetails}</h4>
                    <p className="text-xs text-gold-500">{lang === 'en' ? 'Ensure name matches passport / national ID' : 'يرجى إدخال اسمك كما هو مدون بجواز السفر'}</p>
                  </div>

                  <div className="bg-white border border-gold-200 rounded-lg p-6 shadow-sm space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gold-600 mb-1.5">{t.fullName} *</label>
                      <input
                        type="text"
                        required
                        placeholder={lang === 'en' ? 'e.g. Salem Al Ameri' : 'مثال: سالم العامري'}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full p-2.5 border border-gold-200 rounded-sm text-sm focus:ring-1 focus:ring-gold-400 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gold-600 mb-1.5">{t.emailLabel} *</label>
                        <input
                          type="email"
                          required
                          placeholder="salem@domain.ae"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full p-2.5 border border-gold-200 rounded-sm text-sm focus:ring-1 focus:ring-gold-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gold-600 mb-1.5">{t.phoneLabel} *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+971 50 123 4567"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full p-2.5 border border-gold-200 rounded-sm text-sm focus:ring-1 focus:ring-gold-400 focus:outline-none text-left"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gold-600 mb-1.5">{t.specialRequests}</label>
                      <textarea
                        rows={3}
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        placeholder={lang === 'en' ? 'Dietary request, celebratory stay, early arrival request...' : 'ملاحظات غذائية، احتفال بمناسبة خاصة، طلب وصول مبكر...'}
                        className="w-full p-2.5 border border-gold-200 rounded-sm text-sm focus:ring-1 focus:ring-gold-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Summary & Confirm */}
              {step === 5 && selectedRoom && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 max-w-4xl mx-auto">
                  
                  {/* Left Column: Booking details summary */}
                  <div className="md:col-span-7 space-y-6">
                    <h4 className="font-serif text-xl font-bold text-gold-900 border-b border-gold-200 pb-2">{t.reviewBooking}</h4>
                    
                    <div className="bg-white border border-gold-200 rounded-lg p-5 shadow-sm space-y-4">
                      {/* Selected Room overview */}
                      <div className="flex items-center space-x-4 rtl:space-x-reverse border-b border-gold-100 pb-4">
                        <img
                          src={selectedRoom.image}
                          alt={lang === 'en' ? selectedRoom.nameEn : selectedRoom.nameAr}
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 rounded-sm object-cover shrink-0"
                        />
                        <div>
                          <span className="block text-[10px] text-gold-500 font-bold uppercase">{t.roomSelected}</span>
                          <span className="text-sm font-bold text-gold-950">
                            {lang === 'en' ? selectedRoom.nameEn : selectedRoom.nameAr}
                          </span>
                        </div>
                      </div>

                      {/* Dates / Guests details */}
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <strong className="block text-[10px] text-gold-500 uppercase">{t.dates}</strong>
                          <span className="text-gold-900 font-semibold">{checkIn} — {checkOut}</span>
                        </div>
                        <div>
                          <strong className="block text-[10px] text-gold-500 uppercase">{t.stayDuration}</strong>
                          <span className="text-gold-900 font-semibold">{nights} {nights === 1 ? t.night : t.nights}</span>
                        </div>
                        <div>
                          <strong className="block text-[10px] text-gold-500 uppercase">{t.guestsCount}</strong>
                          <span className="text-gold-900 font-semibold">{adults} {t.adults}, {children} {t.children}</span>
                        </div>
                      </div>

                      {/* Experiences selected summary */}
                      <div className="border-t border-gold-100 pt-4">
                        <strong className="block text-[10px] text-gold-500 uppercase mb-1.5">{t.addonsSelected}</strong>
                        {selectedAddOns.length === 0 ? (
                          <span className="text-xs text-gold-400 italic">{t.noAddons}</span>
                        ) : (
                          <ul className="space-y-1 text-xs text-gold-850 list-disc list-inside">
                            {selectedAddOns.map((id) => {
                              const ad = ADD_ONS.find((a) => a.id === id);
                              return (
                                <li key={id}>
                                  {lang === 'en' ? ad?.nameEn : ad?.nameAr}
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Complete Invoice Breakdown */}
                  <div className="md:col-span-5 bg-white border border-gold-200 rounded-lg p-5 shadow-lg h-fit space-y-4">
                    <h4 className="font-serif text-sm font-bold text-gold-900 uppercase tracking-widest border-b border-gold-100 pb-2 flex items-center space-x-2 rtl:space-x-reverse">
                      <Receipt className="w-4 h-4 text-gold-500" />
                      <span>{t.priceSummary}</span>
                    </h4>

                    <div className="space-y-2.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gold-600">{t.subtotal}</span>
                        <span className="font-semibold font-mono">{roomTotal.toLocaleString()} {t.currency}</span>
                      </div>
                      
                      {addOnsTotal > 0 && (
                        <div className="flex justify-between">
                          <span className="text-gold-600">{t.addonsSubtotal}</span>
                          <span className="font-semibold font-mono">{addOnsTotal.toLocaleString()} {t.currency}</span>
                        </div>
                      )}

                      <div className="border-t border-gold-100 pt-2 flex justify-between text-[11px]">
                        <span className="text-gold-500">{t.municipalityFee}</span>
                        <span className="font-mono">{municipalityFee.toLocaleString()} {t.currency}</span>
                      </div>

                      <div className="flex justify-between text-[11px]">
                        <span className="text-gold-500">{t.serviceCharge}</span>
                        <span className="font-mono">{serviceCharge.toLocaleString()} {t.currency}</span>
                      </div>

                      <div className="flex justify-between text-[11px]">
                        <span className="text-gold-500">
                          {t.tourismDirham} <span className="text-[9px] text-gold-400">({nights} × AED 20)</span>
                        </span>
                        <span className="font-mono">{tourismDirham.toLocaleString()} {t.currency}</span>
                      </div>

                      <div className="flex justify-between text-[11px] border-b border-gold-100 pb-2">
                        <span className="text-gold-500">{t.vat}</span>
                        <span className="font-mono">{vat.toLocaleString()} {t.currency}</span>
                      </div>

                      <div className="flex justify-between items-baseline pt-2">
                        <span className="text-sm font-bold text-gold-900 uppercase tracking-wider">{t.grandTotal}</span>
                        <span className="text-lg font-bold text-gold-900 font-serif">
                          {grandTotal.toLocaleString()} {t.currency}
                        </span>
                      </div>
                    </div>

                    <div className="bg-amber-50 border border-amber-100 rounded p-2.5 text-[10px] text-amber-800 leading-relaxed flex items-start space-x-1.5 rtl:space-x-reverse">
                      <Info className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{lang === 'en' ? 'Note: Payment will be handled directly at the resort during your check-in. Credit card details are only used for booking guarantee.' : 'ملاحظة: سيتم الدفع في المنتجع أثناء الوصول. تفاصيل البطاقة تُستخدم فقط لتأمين الحجز.'}</span>
                    </div>
                  </div>

                </div>
              )}
            </div>
          )}

        </div>

        {/* Footer controls */}
        {!confirmedBooking && (
          <div className="bg-gold-100 border-t border-gold-200 px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => {
                if (step > 1) setStep(step - 1);
                else onClose();
              }}
              className="px-5 py-2.5 rounded-sm border border-gold-300 text-gold-800 font-semibold tracking-wider uppercase text-xs hover:bg-gold-200 transition-all cursor-pointer flex items-center space-x-1.5 rtl:space-x-reverse"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              <span>{step === 1 ? (lang === 'en' ? 'Cancel' : 'إلغاء') : t.btnBack}</span>
            </button>

            <button
              onClick={() => {
                if (step < 5) {
                  // Validations
                  if (step === 2 && !selectedRoom) {
                    alert(lang === 'en' ? 'Please select a sanctuary first' : 'يرجى اختيار ملاذ أولاً للمتابعة');
                    return;
                  }
                  if (step === 4 && (!fullName || !email || !phone)) {
                    alert(lang === 'en' ? 'Please complete all required guest details' : 'يرجى إكمال جميع بيانات الضيف المطلوبة');
                    return;
                  }
                  setStep(step + 1);
                } else {
                  handleConfirmBooking();
                }
              }}
              className="px-6 py-2.5 bg-gold-500 hover:bg-gold-600 text-white font-semibold tracking-wider uppercase text-xs rounded-sm transition-all cursor-pointer flex items-center space-x-1.5 rtl:space-x-reverse shadow-md"
            >
              <span>{step === 5 ? t.btnConfirm : t.btnNext}</span>
              {step < 5 && <ChevronRight className="w-4 h-4 rtl:rotate-180" />}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
