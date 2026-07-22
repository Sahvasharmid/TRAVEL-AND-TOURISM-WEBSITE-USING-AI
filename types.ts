import React, { useState } from 'react';
import { X, Search, Calendar, FileText, AlertTriangle, ShieldCheck, Mail, Clipboard } from 'lucide-react';
import { Booking, Language } from '../types';
import { TRANSLATIONS } from '../data';

interface MyBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export default function MyBookingsModal({ isOpen, onClose, lang }: MyBookingsModalProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  const [bookingRef, setBookingRef] = useState('');
  const [email, setEmail] = useState('');
  const [foundBooking, setFoundBooking] = useState<Booking | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [cancellationComplete, setCancellationComplete] = useState(false);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    setFoundBooking(null);

    const storedBookingsStr = localStorage.getItem('almanzil_bookings') || '[]';
    const bookings: Booking[] = JSON.parse(storedBookingsStr);

    const match = bookings.find(
      (b) =>
        b.id.trim().toUpperCase() === bookingRef.trim().toUpperCase() &&
        b.guestDetails.email.trim().toLowerCase() === email.trim().toLowerCase()
    );

    if (match) {
      setFoundBooking(match);
    }
  };

  const handleCancelBooking = () => {
    if (!foundBooking) return;

    const storedBookingsStr = localStorage.getItem('almanzil_bookings') || '[]';
    const bookings: Booking[] = JSON.parse(storedBookingsStr);

    const updatedBookings = bookings.map((b) => {
      if (b.id === foundBooking.id) {
        return { ...b, status: 'cancelled' as const };
      }
      return b;
    });

    localStorage.setItem('almanzil_bookings', JSON.stringify(updatedBookings));
    
    setFoundBooking({
      ...foundBooking,
      status: 'cancelled',
    });
    setShowCancelConfirm(false);
    setCancellationComplete(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="bg-gold-50 text-gold-950 w-full max-w-xl rounded-lg shadow-2xl overflow-hidden border border-gold-200/60 max-h-[92vh] flex flex-col relative animate-fade-in">
        
        {/* Header bar */}
        <div className="bg-gold-950 text-gold-100 px-6 py-4 flex items-center justify-between border-b border-gold-900">
          <span className="font-serif text-lg font-bold tracking-wider uppercase">{t.btnModifyRes}</span>
          <button
            onClick={() => {
              onClose();
              setFoundBooking(null);
              setHasSearched(false);
              setShowCancelConfirm(false);
              setCancellationComplete(false);
              setBookingRef('');
              setEmail('');
            }}
            className="text-gold-300 hover:text-gold-100 p-1.5 hover:bg-gold-900/50 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {cancellationComplete ? (
            /* Cancel confirmation success screen */
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-red-50 text-red-650 border border-red-200 rounded-full flex items-center justify-center mx-auto">
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
              <h4 className="font-serif text-xl font-bold text-red-950">{t.cancelSuccess}</h4>
              <p className="text-xs text-gold-700 max-w-sm mx-auto leading-relaxed">{t.cancelSuccessSub}</p>
              <button
                onClick={onClose}
                className="px-6 py-2 bg-gold-900 text-gold-100 font-semibold uppercase text-xs rounded-sm tracking-wider cursor-pointer hover:bg-gold-950"
              >
                {t.btnClose}
              </button>
            </div>
          ) : !foundBooking ? (
            /* Search form screen */
            <div className="space-y-6">
              <div className="text-center">
                <h4 className="font-serif text-lg font-bold text-gold-900">{t.modifyTitle}</h4>
                <p className="text-xs text-gold-600 max-w-sm mx-auto mt-1 leading-relaxed">{t.modifySub}</p>
              </div>

              <form onSubmit={handleSearch} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gold-600">
                    {t.bookingRef}
                  </label>
                  <div className="relative">
                    <Clipboard className="w-4 h-4 text-gold-400 absolute left-3 top-3 rtl:right-3 rtl:left-auto" />
                    <input
                      type="text"
                      required
                      placeholder={t.placeholderRef}
                      value={bookingRef}
                      onChange={(e) => setBookingRef(e.target.value)}
                      className="w-full pl-9 pr-4 rtl:pr-9 rtl:pl-4 py-2.5 border border-gold-200 rounded-sm text-sm focus:ring-1 focus:ring-gold-400 focus:outline-none uppercase font-mono tracking-wider"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gold-600">
                    {t.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gold-400 absolute left-3 top-3 rtl:right-3 rtl:left-auto" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. salem@domain.ae"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-4 rtl:pr-9 rtl:pl-4 py-2.5 border border-gold-200 rounded-sm text-sm focus:ring-1 focus:ring-gold-400 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gold-500 hover:bg-gold-600 text-white font-semibold text-xs tracking-widest uppercase rounded-sm cursor-pointer transition-colors flex items-center justify-center space-x-2 rtl:space-x-reverse shadow"
                >
                  <Search className="w-4 h-4" />
                  <span>{t.btnFindBooking}</span>
                </button>
              </form>

              {hasSearched && !foundBooking && (
                <div className="p-3 bg-red-50 border border-red-100 rounded text-xs text-red-700 text-center flex items-center justify-center space-x-2 rtl:space-x-reverse">
                  <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
                  <span>{t.bookingNotFound}</span>
                </div>
              )}
            </div>
          ) : (
            /* Booking Details and actions screen */
            <div className="space-y-6">
              
              {/* Badge for reservation status */}
              <div className="flex items-center justify-between border-b border-gold-200 pb-3">
                <div>
                  <span className="block text-[10px] text-gold-500 uppercase tracking-wider font-bold">{t.bookingRef}</span>
                  <span className="text-base font-bold font-mono text-gold-950">{foundBooking.id}</span>
                </div>
                <div>
                  {foundBooking.status === 'confirmed' ? (
                    <span className="inline-flex items-center space-x-1 rtl:space-x-reverse px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-[10px] font-bold border border-green-200 uppercase tracking-wider">
                      <ShieldCheck className="w-3 h-3 text-green-500" />
                      <span>{lang === 'en' ? 'Active Stay' : 'إقامة نشطة'}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-red-50 text-red-700 text-[10px] font-bold border border-red-200 uppercase tracking-wider">
                      <span>{lang === 'en' ? 'Cancelled' : 'تم الإلغاء'}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Grid detail overview */}
              <div className="bg-white border border-gold-200 rounded-lg p-4 space-y-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gold-500">{t.fullName}</span>
                  <span className="font-semibold text-gold-900">{foundBooking.guestDetails.fullName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gold-500">{t.roomSelected}</span>
                  <span className="font-semibold text-gold-900">
                    {lang === 'en' ? foundBooking.room.nameEn : foundBooking.room.nameAr}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gold-500">{t.dates}</span>
                  <span className="font-semibold text-gold-900">{foundBooking.checkIn} — {foundBooking.checkOut}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gold-500">{t.stayDuration}</span>
                  <span className="font-semibold text-gold-900">
                    {foundBooking.nights} {foundBooking.nights === 1 ? t.night : t.nights}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gold-500">{t.guestsCount}</span>
                  <span className="font-semibold text-gold-900">
                    {foundBooking.guests.adults} {t.adults}, {foundBooking.guests.children} {t.children}
                  </span>
                </div>
                <div className="border-t border-gold-100 pt-3 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-gold-600">{t.grandTotal}</span>
                  <span className="text-sm font-bold text-gold-950 font-serif">
                    {foundBooking.grandTotal.toLocaleString()} {t.currency}
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              {foundBooking.status === 'confirmed' && (
                <div className="space-y-3 pt-2">
                  {!showCancelConfirm ? (
                    <button
                      onClick={() => setShowCancelConfirm(true)}
                      className="w-full py-2.5 rounded-sm border border-red-250 text-red-650 hover:bg-red-50 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors text-center block"
                    >
                      {t.btnCancelStay}
                    </button>
                  ) : (
                    <div className="bg-red-50 border border-red-200 rounded p-4 space-y-4 animate-slide-in">
                      <div className="flex items-start space-x-2.5 rtl:space-x-reverse text-xs text-red-800 leading-relaxed">
                        <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                        <span>{t.cancelConfirmMsg}</span>
                      </div>
                      <div className="flex items-center justify-end space-x-3 rtl:space-x-reverse text-xs font-sans">
                        <button
                          onClick={() => setShowCancelConfirm(false)}
                          className="px-3.5 py-1.5 border border-gold-300 text-gold-800 font-semibold uppercase rounded hover:bg-gold-100 cursor-pointer"
                        >
                          {lang === 'en' ? 'Keep Booking' : 'الاحتفاظ بالحجز'}
                        </button>
                        <button
                          onClick={handleCancelBooking}
                          className="px-3.5 py-1.5 bg-red-600 text-white font-semibold uppercase rounded hover:bg-red-700 cursor-pointer"
                        >
                          {lang === 'en' ? 'Confirm Cancellation' : 'تأكيد الإلغاء'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

        </div>

        {/* Back control */}
        {foundBooking && !cancellationComplete && (
          <div className="bg-gold-100 border-t border-gold-200 px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => {
                setFoundBooking(null);
                setHasSearched(false);
                setShowCancelConfirm(false);
              }}
              className="px-4 py-2 border border-gold-300 text-gold-800 font-semibold tracking-wider uppercase text-xs hover:bg-gold-200 transition-all rounded-sm cursor-pointer"
            >
              {lang === 'en' ? 'Back to Search' : 'العودة للبحث'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
