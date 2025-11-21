import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, BookOpen, Image as ImageIcon, MessageCircle, Home, Feather } from 'lucide-react';
import Hero from './components/Hero';
import Biography from './components/Biography';
import Gallery from './components/Gallery';
import ChatBot from './components/ChatBot';
import Footer from './components/Footer';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'خانه', path: '/', icon: <Home size={18} /> },
    { name: 'زندگینامه', path: '/biography', icon: <Feather size={18} /> },
    { name: 'گالری تصاویر', path: '/gallery', icon: <ImageIcon size={18} /> },
    { name: 'گفتگو با هوش مصنوعی', path: '/chat', icon: <MessageCircle size={18} /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-mazari-blue rounded-full flex items-center justify-center text-white font-bold text-xl">
                ب
              </div>
              <span className="font-bold text-xl text-mazari-dark hidden sm:block">یادمان بابه مزاری</span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-200 ${
                  isActive(item.path)
                    ? 'bg-mazari-blue/10 text-mazari-blue font-bold'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-mazari-blue'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-gray-700 p-2 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium ${
                  isActive(item.path)
                    ? 'bg-mazari-blue/10 text-mazari-blue'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50 font-sans" dir="rtl">
        <Navigation />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/biography" element={<Biography />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/chat" element={<ChatBot />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;