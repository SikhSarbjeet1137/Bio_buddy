import React, { useState } from 'react';
import axios from 'axios';
import {
  Mail, Phone, MapPin, Clock,
  Facebook, Twitter, Instagram, Linkedin, Send
} from 'lucide-react';

interface ContactProps {
  darkMode: boolean;
}

const Contact: React.FC<ContactProps> = ({ darkMode }) => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('/api/contact', contactForm); // relative path avoids CORS/network issues in production
      if (response.status === 200) {
        alert('Thank you for your message! We will get back to you within 24 hours.');
        setContactForm({ name: '', email: '', subject: '', message: '' });
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error: unknown) {
      console.error('Error submitting form:', error);
      if (axios.isAxiosError(error) && error.response) {
        alert(`Error ${error.response.status}: ${error.response.data?.message || 'Failed to send message.'}`);
      } else {
        alert('Failed to send message. Please check your internet connection or try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className={`py-16 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Get In Touch</h2>
          <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Details */}
            <div className={`rounded-2xl p-8 ${darkMode ? 'bg-gray-900 border border-gray-700' : 'bg-gray-50 border border-gray-200'} shadow-xl`}>
              <h3 className={`text-2xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Contact Information</h3>
              {/* Phone */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-r from-blue-500 to-green-500 p-3 rounded-xl"><Phone className="h-6 w-6 text-white" /></div>
                  <div>
                    <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Phone</h4>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>+91-1800-123-4567</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>24/7 Emergency Hotline</p>
                  </div>
                </div>
                {/* Email */}
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-r from-green-500 to-blue-500 p-3 rounded-xl"><Mail className="h-6 w-6 text-white" /></div>
                  <div>
                    <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Email</h4>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>support@healthai.com</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>We'll respond within 24 hours</p>
                  </div>
                </div>
                {/* Location */}
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-xl"><MapPin className="h-6 w-6 text-white" /></div>
                  <div>
                    <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Office</h4>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>123 Healthcare Street</p>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Mumbai, Maharashtra 400001</p>
                  </div>
                </div>
                {/* Hours */}
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-xl"><Clock className="h-6 w-6 text-white" /></div>
                  <div>
                    <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Business Hours</h4>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Saturday: 10:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Socials */}
            <div className={`rounded-2xl p-8 ${darkMode ? 'bg-gray-900 border border-gray-700' : 'bg-gray-50 border border-gray-200'} shadow-xl`}>
              <h3 className={`text-2xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-colors duration-200"><Facebook className="h-6 w-6" /></a>
                <a href="#" className="bg-blue-400 text-white p-3 rounded-xl hover:bg-blue-500 transition-colors duration-200"><Twitter className="h-6 w-6" /></a>
                <a href="#" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-200"><Instagram className="h-6 w-6" /></a>
                <a href="#" className="bg-blue-700 text-white p-3 rounded-xl hover:bg-blue-800 transition-colors duration-200"><Linkedin className="h-6 w-6" /></a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`rounded-2xl p-8 ${darkMode ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-gray-200'} shadow-xl`}>
            <h3 className={`text-2xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Your Name *</label>
                  <input type="text" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-blue-500/20`} placeholder="John Doe" required />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email Address *</label>
                  <input type="email" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-blue-500/20`} placeholder="john@example.com" required />
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Subject *</label>
                <input type="text" value={contactForm.subject} onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })} className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-blue-500/20`} placeholder="How can we help you?" required />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Message *</label>
                <textarea value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} rows={6} className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 resize-none ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-blue-500/20`} placeholder="Tell us about your inquiry, feedback, or how we can assist you..." required />
              </div>
              <button type="submit" className={`w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`} disabled={loading}>
                <Send className="h-5 w-5" />
                <span>{loading ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
