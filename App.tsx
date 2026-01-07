import React from 'react';
import Header from './components/Header';
import ActionButtons from './components/ActionButtons';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-grow">
        {/* Sticky Actions Container for better UX on mobile scrolling */}
        <div className="sticky top-0 z-10 bg-slate-50/95 backdrop-blur-sm border-b border-gray-200 shadow-sm md:static md:bg-transparent md:border-0 md:shadow-none">
          <ActionButtons />
        </div>

        {/* FAQ - The Core Content */}
        <FAQSection />

        {/* Contact Information */}
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;