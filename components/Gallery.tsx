import React, { useState } from 'react';
import { GalleryItem } from '../types';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  // Placeholder data - in a real app, these would be actual historical photos
  const items: GalleryItem[] = [
    { id: 1, url: 'https://picsum.photos/seed/mazari1/600/400?grayscale', caption: 'سخنرانی در غرب کابل', category: 'speeches' },
    { id: 2, url: 'https://picsum.photos/seed/mazari2/600/400?grayscale', caption: 'دیدار با مردم', category: 'public' },
    { id: 3, url: 'https://picsum.photos/seed/mazari3/600/400?grayscale', caption: 'دوران جهاد', category: 'jihad' },
    { id: 4, url: 'https://picsum.photos/seed/mazari4/600/800?grayscale', caption: 'پرتره رسمی', category: 'portraits' },
    { id: 5, url: 'https://picsum.photos/seed/mazari5/600/400?grayscale', caption: 'مراسم رسمی حزب وحدت', category: 'speeches' },
    { id: 6, url: 'https://picsum.photos/seed/mazari6/600/400?grayscale', caption: 'در میان مجاهدین', category: 'jihad' },
  ];

  const categories = [
    { id: 'all', label: 'همه' },
    { id: 'speeches', label: 'سخنرانی‌ها' },
    { id: 'jihad', label: 'دوران جهاد' },
    { id: 'public', label: 'دیدار مردمی' },
    { id: 'portraits', label: 'تصاویر پرتره' },
  ];

  const filteredItems = filter === 'all' ? items : items.filter(item => item.category === filter);

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-mazari-dark mb-4">گالری تصاویر</h2>
          <p className="text-gray-600">تصاویری ماندگار از تاریخ مقاومت</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === cat.id
                  ? 'bg-mazari-blue text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="aspect-w-4 aspect-h-3 overflow-hidden">
                <img 
                  src={item.url} 
                  alt={item.caption} 
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4 w-full">
                  <p className="text-white font-bold text-lg">{item.caption}</p>
                  <div className="w-12 h-1 bg-mazari-gold rounded-full mt-2"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;