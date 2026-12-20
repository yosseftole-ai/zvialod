import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { faqList } from '../data/content';

const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleItem = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 mb-6 justify-center">
        <HelpCircle className="text-zvia-light" size={28} />
        <h2 className="text-2xl font-bold text-gray-800">שאלות ותשובות נפוצות</h2>
      </div>
      
      <div className="space-y-3">
        {faqList.map((item) => (
          <div 
            key={item.id} 
            className={`border rounded-xl transition-all duration-200 overflow-hidden ${
              openId === item.id 
                ? 'bg-blue-50 border-blue-200 shadow-sm' 
                : 'bg-white border-gray-200 hover:border-blue-300'
            }`}
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full flex items-start justify-between p-4 text-right focus:outline-none"
              aria-expanded={openId === item.id}
            >
              <span className={`font-bold text-lg leading-snug ${openId === item.id ? 'text-zvia-blue' : 'text-gray-700'}`}>
                {item.question}
              </span>
              <span className="mr-4 mt-1 text-gray-400 flex-shrink-0">
                {openId === item.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </span>
            </button>
            
            <div 
              className={`transition-all duration-300 ease-in-out ${
                openId === item.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="p-4 pt-0 text-gray-600 leading-relaxed border-t border-blue-100/50 whitespace-pre-line">
                {item.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;