import React, { useState } from 'react';
import { Ruler, Users, Bed, ArrowRight, Star } from 'lucide-react';
import { Room, Language } from '../types';
import { ROOMS, TRANSLATIONS } from '../data';

interface AccommodationsProps {
  lang: Language;
  onBookRoom: (room: Room) => void;
}

type RoomFilter = 'all' | 'rooms' | 'suites' | 'villas';

export default function Accommodations({ lang, onBookRoom }: AccommodationsProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';
  const [filter, setFilter] = useState<RoomFilter>('all');

  const filteredRooms = ROOMS.filter((room) => {
    if (filter === 'all') return true;
    if (filter === 'rooms') return room.id === 'heritage-deluxe';
    if (filter === 'suites') return room.id === 'barjeel-suite' || room.id === 'royal-pavilion';
    if (filter === 'villas') return room.id === 'desert-pool-villa';
    return true;
  });

  return (
    <section id="accommodations" className="py-24 bg-gold-50/50 border-b border-gold-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="flex items-center justify-center space-x-1 rtl:space-x-reverse">
            <Star className="w-3.5 h-3.5 fill-gold-300 text-gold-300" />
            <Star className="w-4 h-4 fill-gold-300 text-gold-300" />
            <Star className="w-3.5 h-3.5 fill-gold-300 text-gold-300" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal italic tracking-tight text-gold-900">
            {t.secAccommodationsTitle}
          </h2>
          <div className="h-[1px] w-24 bg-gold-300/30 mx-auto my-2" />
          <p className="font-sans text-xs sm:text-sm text-gold-700/90 leading-relaxed">
            {t.secAccommodationsSub}
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center mb-12">
          <div className="bg-white border border-gold-900/10 p-1 rounded-sm flex space-x-1 rtl:space-x-reverse text-[10px] uppercase tracking-[0.2em] font-sans font-bold text-gold-900">
            {(['all', 'rooms', 'suites', 'villas'] as RoomFilter[]).map((type) => {
              const label =
                type === 'all'
                  ? lang === 'en' ? 'All Retreats' : 'كل الملاذات'
                  : type === 'rooms'
                  ? lang === 'en' ? 'Deluxe Rooms' : 'الغرف الديلوكس'
                  : type === 'suites'
                  ? lang === 'en' ? 'Windtower Suites' : 'الأجنحة الأثرية'
                  : lang === 'en' ? 'Private Villas' : 'الفلل الخاصة';

              const isActive = filter === type;

              return (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-5 py-2.5 rounded-sm transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-gold-900 text-white shadow-xs'
                      : 'hover:text-gold-900 hover:bg-gold-100/50 text-gold-900/60'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {filteredRooms.map((room) => {
            const name = lang === 'en' ? room.nameEn : room.nameAr;
            const desc = lang === 'en' ? room.descriptionEn : room.descriptionAr;
            const view = lang === 'en' ? room.viewEn : room.viewAr;
            const bed = lang === 'en' ? room.bedEn : room.bedAr;
            const amenities = lang === 'en' ? room.amenitiesEn : room.amenitiesAr;

            return (
              <div
                key={room.id}
                className="bg-white border border-gold-900/10 rounded-sm overflow-hidden shadow-xs hover:shadow-md transition-all duration-500 flex flex-col group"
              >
                {/* Image Wrap */}
                <div className="h-64 sm:h-80 overflow-hidden relative border-b border-gold-900/5">
                  <img
                    src={room.image}
                    alt={name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-out filter brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80" />
                  
                  {/* Floating Price tag */}
                  <div className="absolute top-4 right-4 bg-gold-900/90 backdrop-blur-xs text-white py-1.5 px-3.5 text-xs font-semibold rounded-sm font-mono tracking-wider shadow-xs border border-white/10">
                    {room.pricePerNight} {t.currency} / {t.night}
                  </div>

                  {/* Room Name overlying on image bottom */}
                  <div className="absolute bottom-4 left-4 right-4 text-left rtl:text-right">
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-white tracking-wide uppercase">
                      {name}
                    </h3>
                  </div>
                </div>

                {/* Content Block */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  
                  <div className="space-y-4">
                    <p className="font-sans text-xs sm:text-sm text-gold-800 leading-relaxed">
                      {desc}
                    </p>

                    {/* Quick Specs Icons Row */}
                    <div className="grid grid-cols-3 gap-4 py-3 border-y border-gold-900/10 text-[10px] text-gold-700 font-sans font-bold uppercase tracking-wider">
                      <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                        <Ruler className="w-4 h-4 text-gold-300 shrink-0" />
                        <span>{room.size} {t.sqm}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                        <Users className="w-4 h-4 text-gold-300 shrink-0" />
                        <span>{room.capacityAdults} {t.adults}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                        <Bed className="w-4 h-4 text-gold-300 shrink-0" />
                        <span className="truncate">{bed}</span>
                      </div>
                    </div>

                    {/* Amenities Checklist */}
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-gold-300 mb-2">{t.amenities}</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gold-700/90">
                        {amenities.map((amenity, key) => (
                          <span key={key} className="flex items-center space-x-1.5 rtl:space-x-reverse">
                            <span className="w-1 h-1 rounded-full bg-gold-300" />
                            <span>{amenity}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* CTA Book Room */}
                  <button
                    onClick={() => onBookRoom(room)}
                    className="w-full sm:w-auto self-start px-8 py-3 bg-gold-900 hover:bg-gold-300 text-white font-sans text-[10px] font-bold tracking-[0.2em] rounded-sm transition-colors duration-300 uppercase cursor-pointer shadow-xs flex items-center justify-center space-x-2 rtl:space-x-reverse border border-gold-900/10 group/btn"
                  >
                    <span>{lang === 'en' ? 'Book This Sanctuary' : 'احجز هذا الملاذ الخلاب'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1 transition-transform text-white" />
                  </button>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
