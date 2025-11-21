import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-mazari-dark overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] bg-repeat"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 text-center md:text-right space-y-6">
          <div className="inline-block bg-mazari-gold/20 text-mazari-gold px-4 py-1 rounded-full text-sm font-bold border border-mazari-gold/30">
            فریاد عدالت‌خواهی
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            شهید وحدت ملی <br />
            <span className="text-mazari-gold">استاد عبدالعلی مزاری</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl">
            «من می‌خواهم که دیگر هزاره بودن جرم نباشد.»
            <br/>
            این وب‌سایت تلاشی است برای بازخوانی اندیشه‌ها، تاریخ و میراث ماندگار بابه مزاری در راه تحقق عدالت اجتماعی و برادری در افغانستان.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
            <Link 
              to="/biography"
              className="px-8 py-3 bg-mazari-gold hover:bg-yellow-500 text-mazari-dark font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              زندگینامه
              <ArrowLeft size={20} />
            </Link>
            <Link 
              to="/chat"
              className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg backdrop-blur-sm border border-white/20 transition-colors"
            >
              گفتگو با هوش مصنوعی
            </Link>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex justify-center relative">
          <div className="absolute inset-0 bg-mazari-blue/30 blur-[100px] rounded-full transform translate-y-10"></div>
          {/* Using a placeholder that resembles a historical portrait style */}
          <div className="relative w-[350px] h-[450px] bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border-4 border-mazari-gold/30">
            <img 
              src="https://picsum.photos/seed/mazari/400/500?grayscale" 
              alt="Portrait" 
              className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-mazari-dark via-transparent to-transparent opacity-90"></div>
            <div className="absolute bottom-6 right-6 text-white">
              <p className="text-sm opacity-75">۱۳۲۶ - ۱۳۷۳</p>
              <h3 className="text-xl font-bold">بامیان تا کابل</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;