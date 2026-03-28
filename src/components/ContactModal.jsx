import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

export default function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  // Close modal when pressing escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Send the email using EmailJS
      await emailjs.send(
        'YOUR_SERVICE_ID', // e.g. 'service_xxxxxxx'
        'YOUR_TEMPLATE_ID', // e.g. 'template_xxxxxxx'
        {
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.message,
          to_email: 'benagyemang904@gmail.com', // To ensure it's clear who it's going to
        },
        'YOUR_PUBLIC_KEY' // e.g. 'xxxxxxxxxxxxxxxxxx'
      );
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      // Close the modal after 2 seconds on success
      setTimeout(() => {
        onClose();
        setSubmitStatus(null);
      }, 2000);
      
    } catch (error) {
      console.error('Email sending failed:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-fade-up">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-[32px] bg-white shadow-2xl p-6 sm:p-8"
        style={{ fontFamily: 'DM Sans, sans-serif' }}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-gray-500"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 1L1 13M1 1L13 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className="flex flex-col gap-4">
          {/* Intro Text */}
          <div className="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-50 text-center">
            <p className="text-gray-600 text-sm leading-relaxed">
              I welcome opportunities for collaboration, research engagement, and academic or professional discussions in geoscience and geotechnical engineering. Please feel free to reach out with inquiries or to connect.
            </p>
          </div>

          {/* Email Card */}
          <div className="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-50 flex flex-col items-center text-center">
            <div className="w-10 h-10 mb-2 flex items-center justify-center">
              <svg width="28" height="22" viewBox="0 0 28 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 2L14 11L26 2M2 20H26V2H2V20Z" stroke="#F5A623" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-[#0B1B3D] font-bold text-lg mb-1" style={{ fontFamily: 'Sora, sans-serif' }}>Email</h3>
            <a href="mailto:benagyemang904@gmail.com" className="text-gray-600 text-sm hover:text-[#F5A623] transition-colors">
              benagyemang904@gmail.com
            </a>
          </div>

          {/* LinkedIn Card */}
          <div className="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-50 flex flex-col items-center text-center">
            <div className="w-10 h-10 mb-2 flex items-center justify-center">
               <div className="bg-[#F5A623] rounded-md w-8 h-8 flex items-center justify-center text-white font-bold text-xl">
                 in
               </div>
            </div>
            <h3 className="text-[#0B1B3D] font-bold text-lg mb-1" style={{ fontFamily: 'Sora, sans-serif' }}>LinkedIn</h3>
            <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-600 text-sm hover:text-[#F5A623] transition-colors">
              Click here to connect
            </a>
          </div>

          {/* Contact Form Section */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-50 mt-2">
            <div className="text-center mb-6">
              <h2 className="text-[#0B1B3D] font-bold text-2xl mb-3" style={{ fontFamily: 'Sora, sans-serif' }}>Get In Touch</h2>
              <div className="w-8 h-[3px] bg-[#F5A623] mx-auto rounded-full"></div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input 
                type="text" 
                placeholder="Enter your name" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-800 text-sm focus:outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623] transition-all placeholder-gray-400"
              />
              <input 
                type="email" 
                placeholder="Enter email address" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-800 text-sm focus:outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623] transition-all placeholder-gray-400"
              />
              <textarea 
                placeholder="Enter your message" 
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-800 text-sm focus:outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623] transition-all placeholder-gray-400 resize-none"
              />
              <button 
                type="submit"
                disabled={isSubmitting}
                className={`w-full ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#F5A623] hover:bg-[#d98d1a]'} text-white font-medium py-3.5 rounded-xl transition-colors mt-2 text-sm flex items-center justify-center gap-2`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
              
              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="text-center text-green-600 text-sm font-medium mt-2 p-2 bg-green-50 rounded-lg">
                  Message sent successfully! I will get back to you soon.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="text-center text-red-600 text-sm font-medium mt-2 p-2 bg-red-50 rounded-lg">
                  Failed to send message. Please try again or email directly.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}