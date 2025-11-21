import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-mazari-dark text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-right">
          
          {/* Column 1 */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-mazari-gold">درباره ما</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              این وب‌سایت با هدف گردآوری اسناد تاریخی و معرفی شخصیت والای شهید وحدت ملی، استاد عبدالعلی مزاری ایجاد شده است.
            </p>
          </div>

          {/* Column 2 */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-mazari-gold">دسترسی سریع</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#/" className="hover:text-white transition-colors">خانه</a></li>
              <li><a href="#/biography" className="hover:text-white transition-colors">زندگینامه</a></li>
              <li><a href="#/gallery" className="hover:text-white transition-colors">گالری</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-mazari-gold">تماس</h3>
            <p className="text-gray-400 text-sm">
              برای ارسال اسناد و تصاویر تاریخی با ما در تماس باشید.
            </p>
            <div className="text-gray-500 text-sm dir-ltr">
              info@babamazari.com
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col items-center justify-center">
          <p className="text-gray-500 text-sm flex items-center gap-1">
            طراحی شده با <Heart size={14} className="text-red-500 fill-current" /> برای تاریخ و عدالت
          </p>
          <p className="text-gray-600 text-xs mt-2">
            © {new Date().getFullYear()} Baba Mazari Archive. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;