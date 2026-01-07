import React from 'react';
import { MessageCircle, ExternalLink } from 'lucide-react';
import { importantLinks } from '../data/content';

const ActionButtons: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto px-4 py-8">
      {importantLinks.map((link, index) => (
        <a
          key={index}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            flex items-center justify-center gap-3 px-6 py-4 rounded-xl shadow-lg transition-transform transform hover:-translate-y-1 hover:shadow-xl font-bold text-lg
            ${link.icon === 'whatsapp' 
              ? 'bg-green-500 text-white hover:bg-green-600' 
              : 'bg-zvia-blue text-white hover:bg-blue-900'}
          `}
        >
          {link.icon === 'whatsapp' ? <MessageCircle size={24} /> : <ExternalLink size={24} />}
          {link.title}
        </a>
      ))}
    </div>
  );
};

export default ActionButtons;