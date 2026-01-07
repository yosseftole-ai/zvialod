import React, { useState } from 'react';
import { School } from 'lucide-react';

const Header: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  // Using lh3.googleusercontent.com/d/ format which is often more reliable for direct embedding than drive.google.com/uc
  const logoUrl = "https://lh3.googleusercontent.com/d/1rZ6hlntWqWHYrkpgshttE7VPuNmjaL2L";

  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-6">
        
        {/* Logo Container */}
        <div className="flex justify-center items-center mb-6">
          {!imgError ? (
            <img 
              src={logoUrl}
              alt="לוגו ישיבת צביה לוד" 
              className="h-32 md:h-40 w-auto object-contain drop-shadow-sm transition-transform hover:scale-105 duration-300"
              onError={() => setImgError(true)}
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
            />
          ) : (
            <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
              <div className="h-20 w-20 bg-white rounded-full flex items-center justify-center text-zvia-blue shadow-sm mb-2">
                <School size={40} />
              </div>
              <span className="text-sm font-bold text-gray-400">ישיבת צביה לוד</span>
              <span className="text-xs text-red-400 mt-1">
                (נא לוודא שהתמונה בדרייב פתוחה לצפייה ציבורית)
              </span>
            </div>
          )}
        </div>

        {/* Title Section */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-black text-zvia-blue tracking-tight">
            ישיבה תיכונית צביה אלישיב לוד
          </h1>
          <p className="text-lg text-gray-600 font-medium">
            שער הכניסה שלכם לשנת הלימודים הבאה
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;