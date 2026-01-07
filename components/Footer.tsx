import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zvia-blue text-white py-6 mt-auto">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <p className="font-medium">ישיבה תיכונית צביה אלישיב לוד</p>
        <p className="text-sm text-blue-200 mt-1">חינוך למצוינות, ערכים ואהבת הארץ</p>
        <div className="mt-4 text-xs text-blue-300">
          &copy; {new Date().getFullYear()} כל הזכויות שמורות ליוסף טולידנו
        </div>
      </div>
    </footer>
  );
};

export default Footer;