import React from 'react';
import { Phone, MapPin, Navigation, User } from 'lucide-react';
import { contactInfo } from '../data/content';

const ContactSection: React.FC = () => {
  return (
    <section className="bg-white py-12 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4">
        
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-10">
          יצירת קשר והגעה
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Cards */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-zvia-blue mb-4 flex items-center gap-2">
              <Phone size={20} />
              אנשי קשר
            </h3>
            <div className="bg-gray-50 rounded-xl p-6 shadow-sm border border-gray-100">
              <ul className="space-y-6">
                {contactInfo.map((info, idx) => (
                  <li key={idx} className="flex flex-col border-b border-gray-200 last:border-0 pb-4 last:pb-0">
                    <span className="font-semibold text-gray-700 flex items-center gap-2">
                      <User size={16} className="text-zvia-light" />
                      {info.role}
                    </span>
                    {info.name && <span className="text-gray-900 font-bold mr-6">{info.name}</span>}
                    <a href={`tel:${info.phone}`} className="text-xl text-zvia-blue font-mono mt-1 mr-6 hover:underline">
                      {info.phone}
                    </a>
                    {info.note && <span className="text-xs text-gray-500 mr-6">{info.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Location Card */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-zvia-blue mb-4 flex items-center gap-2">
              <MapPin size={20} />
              כתובת והגעה
            </h3>
            <div className="bg-gray-50 rounded-xl p-6 shadow-sm border border-gray-100 h-full flex flex-col">
              <div className="mb-6">
                <p className="text-lg font-medium text-gray-800 mb-2">
                  רחוב כצנלסון 4, לוד
                </p>
                <p className="text-gray-600 mb-4">
                  בווייז: ישיבת צביה לוד מגדל המים אבוג'ון
                </p>
                
                <a 
                  href="https://waze.com/ul?q=Yeshiva%20Tichonit%20Zvia%20Lod" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-blue-100 text-zvia-blue rounded-lg font-bold hover:bg-blue-200 transition-colors"
                >
                  <Navigation size={18} />
                  נווט באמצעות Waze
                </a>
              </div>

              {/* Google Maps Iframe */}
              <div className="flex-grow w-full rounded-lg overflow-hidden border border-gray-200 shadow-inner min-h-[200px]">
                <iframe 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, minHeight: '200px' }}
                  loading="lazy" 
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://maps.google.com/maps?q=Katznelson+4,+Lod&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  title="מפת הגעה לישיבה"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;