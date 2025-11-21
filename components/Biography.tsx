import React from 'react';

const Biography: React.FC = () => {
  const events = [
    {
      year: '۱۳۲۶',
      title: 'تولد',
      description: 'تولد در روستای نانوایی، چهارکنت، ولایت بلخ در خانواده‌ای زراعت‌پیشه.'
    },
    {
      year: '۱۳۵۰',
      title: 'دوران سربازی و تحصیل',
      description: 'آغاز دوران سربازی و پس از آن ادامه تحصیلات دینی در قم و نجف.'
    },
    {
      year: '۱۳۶۸',
      title: 'تاسیس حزب وحدت',
      description: 'امضای میثاق وحدت و تاسیس حزب وحدت اسلامی افغانستان برای انسجام جامعه تشیع و هزاره.'
    },
    {
      year: '۱۳۷۱',
      title: 'مقاومت غرب کابل',
      description: 'آغاز مقاومت تاریخی در غرب کابل برای دفاع از حقوق سیاسی و اجتماعی مردم محروم.'
    },
    {
      year: '۱۳۷۳',
      title: 'شهادت',
      description: 'شهادت مظلومانه به دست گروه طالبان در ۲۲ حوت ۱۳۷۳.'
    }
  ];

  return (
    <div className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-mazari-dark mb-4">زندگینامه و مبارزات</h2>
          <div className="w-24 h-1 bg-mazari-gold mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600">مروری بر ایستگاه‌های مهم زندگی رهبر شهید</p>
        </div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:mr-auto before:ml-auto before:h-full before:w-0.5 before:bg-gray-200 md:before:mx-auto">
          {events.map((event, index) => (
            <div key={index} className="relative flex flex-col md:flex-row items-center justify-between md:even:flex-row-reverse group">
              
              {/* Timeline Dot */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-mazari-gold rounded-full border-4 border-white shadow-md z-10 group-hover:scale-125 transition-transform"></div>

              {/* Date (Mobile: Top, Desktop: Side) */}
              <div className="mb-4 md:mb-0 md:w-5/12 text-center md:text-left md:group-even:text-right px-4">
                <span className="inline-block px-4 py-1 bg-mazari-blue text-white text-sm font-bold rounded-full">
                  {event.year}
                </span>
              </div>

              {/* Content Card */}
              <div className="w-full md:w-5/12 bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow relative">
                {/* Arrow */}
                <div className={`hidden md:block absolute top-0 w-4 h-4 bg-gray-50 transform rotate-45 border-t border-l border-gray-100 ${index % 2 === 0 ? '-right-2 border-r-0 border-b-0' : '-left-2 border-r-0 border-b-0'} mt-1`}></div>
                
                <h3 className="text-xl font-bold text-mazari-dark mb-2">{event.title}</h3>
                <p className="text-gray-600 leading-relaxed text-justify">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-mazari-blue/5 rounded-2xl border border-mazari-blue/10">
          <h3 className="text-2xl font-bold text-mazari-blue mb-4 text-center">اندیشه عدالت اجتماعی</h3>
          <p className="text-gray-700 leading-8 text-justify">
            مهم‌ترین شاخصه فکری استاد مزاری، عدالت اجتماعی بود. او معتقد بود که تا زمانی که حقوق تمام اقوام افغانستان به رسمیت شناخته نشود و ساختار قدرت به گونه‌ای عادلانه توزیع نگردد، صلح پایدار در کشور برقرار نخواهد شد. جمله معروف او «می‌خواهم دیگر هزاره بودن جرم نباشد» عصاره مبارزات او علیه تبعیض سیستماتیک تاریخی بود.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Biography;