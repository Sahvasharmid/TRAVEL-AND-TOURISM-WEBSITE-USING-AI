import React from 'react';
import { Coffee, Utensils, Award, Wind, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface DiningSpaProps {
  lang: Language;
}

export default function DiningSpa({ lang }: DiningSpaProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  return (
    <div className="space-y-24 py-24 bg-gold-50/30">
      
      {/* ==================================================== */}
      {/* DINING SECTION                                       */}
      {/* ==================================================== */}
      <section id="dining" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Story & Descriptions */}
          <div className="lg:col-span-5 space-y-6 text-left rtl:text-right">
            <div className="inline-flex items-center space-x-2 rtl:space-x-reverse px-3 py-1 bg-gold-300/10 border border-gold-300/20 text-gold-700 text-xs font-sans tracking-[0.2em] font-semibold uppercase rounded-sm">
              <Utensils className="w-3.5 h-3.5 text-gold-300" />
              <span>{lang === 'en' ? 'Fine Emirati Gastronomy' : 'فن الطبخ الإماراتي الراقي'}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-normal italic tracking-tight text-gold-900">
              {t.secDiningTitle}
            </h2>

            <p className="font-sans text-xs sm:text-sm text-gold-700/90 leading-relaxed">
              {t.secDiningSub}
            </p>

            {/* Dining Venues stack */}
            <div className="space-y-4 pt-4">
              
              {/* Venue 1 */}
              <div className="flex space-x-4 rtl:space-x-reverse items-start p-5 bg-white rounded-sm border border-gold-900/10 shadow-xs">
                <div className="p-2.5 bg-gold-100 rounded-sm text-gold-600 shrink-0 border border-gold-900/5">
                  <Award className="w-4 h-4 text-gold-300" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-gold-900">
                    {lang === 'en' ? 'Al Diwan fine dining' : 'المطعم الراقي "الديوان"'}
                  </h4>
                  <p className="text-xs text-gold-700 leading-relaxed opacity-90">
                    {lang === 'en'
                      ? 'Our signature venue serving contemporary Emirati-fusion. Savor 12-hour slow-cooked lamb ouzi, grilled Gulf lobster, and rich camel milk gelato spiced with local saffron.'
                      : 'مطعمنا الحائز على جوائز يقدم مزيجاً من المأكولات الإماراتية المعاصرة. تذوق لحم القوزي المطهو ببطء لمدة 12 ساعة، وإستاكوزا الخليج المشوية، وجيلاتو حليب الإبل مع الزعفران المحلي.'}
                  </p>
                </div>
              </div>

              {/* Venue 2 */}
              <div className="flex space-x-4 rtl:space-x-reverse items-start p-5 bg-white rounded-sm border border-gold-900/10 shadow-xs">
                <div className="p-2.5 bg-gold-100 rounded-sm text-gold-600 shrink-0 border border-gold-900/5">
                  <Coffee className="w-4 h-4 text-gold-300" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-gold-900">
                    {lang === 'en' ? 'The Dunes Lounge' : 'مجلس الكثبان الرملية'}
                  </h4>
                  <p className="text-xs text-gold-700 leading-relaxed opacity-90">
                    {lang === 'en'
                      ? 'An open-air fire pit majlis overlooking the golden valley. Sip traditional Arabian coffee (gahwa), premium loose teas, and sample artisanal date selections under the starry night sky.'
                      : 'مجلس مفتوح على الهواء الطلق يطل على الوادي الذهبي الخلاب. ارتشف القهوة العربية التقليدية (القهوة)، والتمور الفاخرة، والحلويات المحلية تحت قبة السماء المرصعة بالنجوم.'}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Immersive Image Layer */}
          <div className="lg:col-span-7 h-[450px] relative rounded-sm overflow-hidden group border border-gold-900/10 shadow-md">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
              alt="Almanzil Fine Dining"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-102 group-hover:scale-105 transition-all duration-700 brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gold-900/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-left rtl:text-right">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold-300">
                {lang === 'en' ? 'Bespoke Desert Dining' : 'جلسات طعام صحراوية حصرية'}
              </span>
              <p className="font-serif text-base text-white italic mt-1">
                {lang === 'en' ? 'A culinary journey back to Bedouin roots' : 'رحلة تذوق تعود بك إلى الجذور البدوية الأصيلة'}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ==================================================== */}
      {/* SPA & WELLNESS SECTION                               */}
      {/* ==================================================== */}
      <section id="wellness" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Immersive Image Layer (desktop: order-2) */}
          <div className="lg:col-span-7 h-[450px] relative rounded-sm overflow-hidden group border border-gold-900/10 shadow-md lg:order-2">
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80"
              alt="Almanzil Spa Wellness"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-102 group-hover:scale-105 transition-all duration-700 brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gold-900/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-left rtl:text-right">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold-300">
                {lang === 'en' ? 'Restorative Sanctuary' : 'ملاذ لاستعادة الحيوية'}
              </span>
              <p className="font-serif text-base text-white italic mt-1">
                {lang === 'en' ? 'Ancient therapies meet desert calm' : 'علاجات عريقة تلتقي بهدوء الصحراء الساحر'}
              </p>
            </div>
          </div>

          {/* Right Column: Wellness description (desktop: order-1) */}
          <div className="lg:col-span-5 space-y-6 text-left rtl:text-right lg:order-1">
            <div className="inline-flex items-center space-x-2 rtl:space-x-reverse px-3 py-1 bg-gold-300/10 border border-gold-300/20 text-gold-700 text-xs font-sans tracking-[0.2em] font-semibold uppercase rounded-sm">
              <Wind className="w-3.5 h-3.5 text-gold-300" />
              <span>{lang === 'en' ? 'Oasis Holistic Health' : 'علاجات متكاملة بالواحة'}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-normal italic tracking-tight text-gold-900">
              {t.secWellnessTitle}
            </h2>

            <p className="font-sans text-xs sm:text-sm text-gold-700/90 leading-relaxed">
              {t.secWellnessSub}
            </p>

            {/* Wellness offerings list */}
            <div className="space-y-4 pt-4">
              
              <div className="flex space-x-4 rtl:space-x-reverse items-start p-5 bg-white rounded-sm border border-gold-900/10 shadow-xs">
                <div className="p-2.5 bg-gold-100 rounded-sm text-gold-600 shrink-0 border border-gold-900/5">
                  <Sparkles className="w-4 h-4 text-gold-300" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-gold-900">
                    {lang === 'en' ? 'Heritage Hammam Ritual' : 'طقوس الحمام التراثي'}
                  </h4>
                  <p className="text-xs text-gold-700 leading-relaxed opacity-90">
                    {lang === 'en'
                      ? 'Experience a therapeutic clean using traditional eucalyptus-infused olive oil black soap, intensive kessa scrubbing, and mineral-rich red clay from the Atlas Mountains.'
                      : 'استمتع بنقاء علاجي باستخدام صابون زيت الزيتون الأسود التقليدي والمعزز بالكافور، والتقشير العميق بليف الكيسة، والطين الأحمر الغني بالمعادن المستخرج من جبال الأطلس.'}
                  </p>
                </div>
              </div>

              <div className="flex space-x-4 rtl:space-x-reverse items-start p-5 bg-white rounded-sm border border-gold-900/10 shadow-xs">
                <div className="p-2.5 bg-gold-100 rounded-sm text-gold-600 shrink-0 border border-gold-900/5">
                  <Wind className="w-4 h-4 text-gold-300" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-gold-900">
                    {lang === 'en' ? 'Oud & Frankincense Body Therapy' : 'مساج الجسم الفاخر بالعود واللبان'}
                  </h4>
                  <p className="text-xs text-gold-700 leading-relaxed opacity-90">
                    {lang === 'en'
                      ? 'A signature deep massage using warmed essential oils of royal frankincense, local myrrh, and rare cambodian oud, leaving you completely centered and smelling divine.'
                      : 'تدليك عميق خاص باستخدام الزيوت العطرية الدافئة للبان الحوجري الملكي، والمر المحلي، والعود الكمبودي النادر، لتشعر بالسكينة والراحة وتغمرك رائحة عطرة ساحرة.'}
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
