import React, { useState } from 'react';
import { Phone, Mail, MessageCircle, Star, MapPin, Calendar, Award } from 'lucide-react';

interface Doctor {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  experience: number;
  phone: string;
  email: string;
  location: string;
  rating: number;
  totalReviews: number;
  image: string;
  languages: string[];
  availableTime: string;
  consultationFee: number;
}

interface DoctorCardProps {
  doctor: Doctor;
  darkMode: boolean;
  onReviewClick: (doctor: Doctor) => void;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, darkMode, onReviewClick }) => {
  const [showFullInfo, setShowFullInfo] = useState(false);

  const handleWhatsApp = () => {
    const message = `Hello Dr. ${doctor.name}, I would like to schedule a consultation regarding my health concerns.`;
    window.open(`https://wa.me/${doctor.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleCall = () => {
    window.open(`tel:${doctor.phone}`, '_blank');
  };

  const handleEmail = () => {
    window.open(`mailto:${doctor.email}?subject=Consultation Request&body=Hello Dr. ${doctor.name}, I would like to schedule a consultation.`, '_blank');
  };

  return (
    <div className={`rounded-2xl p-6 shadow-xl transition-all duration-300 hover:shadow-2xl hover:transform hover:scale-105 ${
      darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
    }`}>
      {/* Doctor Image and Basic Info */}
      <div className="flex items-start space-x-4 mb-6">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-20 h-20 rounded-full object-cover border-4 border-gradient-to-r from-blue-500 to-green-500"
        />
        <div className="flex-1">
          <h3 className={`text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Dr. {doctor.name}
          </h3>
          <p className={`text-sm mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {doctor.qualification}
          </p>
          <div className="flex items-center space-x-2 mb-2">
            <Award className="h-4 w-4 text-blue-500" />
            <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {doctor.specialization}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(doctor.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {doctor.rating} ({doctor.totalReviews} reviews)
            </span>
          </div>
        </div>
      </div>

      {/* Experience and Details */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-green-500" />
          <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {doctor.experience} years experience
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4 text-red-500" />
          <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {doctor.location}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Available: {doctor.availableTime}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`text-sm font-semibold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
            Consultation Fee: ₹{doctor.consultationFee}
          </span>
        </div>
      </div>

      {/* Languages */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {doctor.languages.map((lang, index) => (
            <span
              key={index}
              className={`px-3 py-1 rounded-full text-xs ${
                darkMode 
                  ? 'bg-gray-700 text-gray-300' 
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {lang}
            </span>
          ))}
        </div>
      </div>

      {/* Contact Buttons */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <button
          onClick={handleCall}
          className="flex items-center justify-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200"
        >
          <Phone className="h-4 w-4" />
          <span className="text-sm">Call</span>
        </button>
        <button
          onClick={handleEmail}
          className="flex items-center justify-center space-x-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors duration-200"
        >
          <Mail className="h-4 w-4" />
          <span className="text-sm">Email</span>
        </button>
        <button
          onClick={handleWhatsApp}
          className="flex items-center justify-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors duration-200"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="text-sm">WhatsApp</span>
        </button>
      </div>

      {/* Review Button */}
      <button
        onClick={() => onReviewClick(doctor)}
        className={`w-full py-2 px-4 rounded-lg border-2 transition-all duration-200 ${
          darkMode
            ? 'border-gray-600 text-gray-300 hover:border-blue-500 hover:text-blue-400'
            : 'border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600'
        }`}
      >
        View Reviews & Add Review
      </button>
    </div>
  );
};

export default DoctorCard;