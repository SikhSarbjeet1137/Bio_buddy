import React, { useState } from 'react';
import { Search, Filter, MapPin } from 'lucide-react';
import DoctorCard from './DoctorCard';
import ReviewModal from './ReviewModal';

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

interface DoctorsSectionProps {
  darkMode: boolean;
}

const DoctorsSection: React.FC<DoctorsSectionProps> = ({ darkMode }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);

  const doctors: Doctor[] = [
    {
      id: '1',
      name: 'Priya Sharma',
      qualification: 'MBBS, MD (Internal Medicine)',
      specialization: 'General Medicine',
      experience: 12,
      phone: '+91-9876543210',
      email: 'dr.priya@healthcare.com',
      location: 'Mumbai, Maharashtra',
      rating: 4.8,
      totalReviews: 127,
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400',
      languages: ['Hindi', 'English', 'Marathi'],
      availableTime: 'Mon-Fri 9AM-6PM',
      consultationFee: 800
    },
    {
      id: '2',
      name: 'Rajesh Kumar',
      qualification: 'MBBS, MS (Cardiology)',
      specialization: 'Cardiology',
      experience: 15,
      phone: '+91-9876543211',
      email: 'dr.rajesh@healthcare.com',
      location: 'Delhi, NCR',
      rating: 4.9,
      totalReviews: 203,
      image: 'https://images.pexels.com/photos/6129967/pexels-photo-6129967.jpeg?auto=compress&cs=tinysrgb&w=400',
      languages: ['Hindi', 'English', 'Punjabi'],
      availableTime: 'Mon-Sat 10AM-5PM',
      consultationFee: 1200
    },
    {
      id: '3',
      name: 'Anita Patel',
      qualification: 'MBBS, MD (Pediatrics)',
      specialization: 'Pediatrics',
      experience: 8,
      phone: '+91-9876543212',
      email: 'dr.anita@healthcare.com',
      location: 'Ahmedabad, Gujarat',
      rating: 4.7,
      totalReviews: 89,
      image: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=400',
      languages: ['Hindi', 'English', 'Gujarati'],
      availableTime: 'Mon-Fri 8AM-4PM',
      consultationFee: 700
    },
    {
      id: '4',
      name: 'Suresh Reddy',
      qualification: 'MBBS, MD (Dermatology)',
      specialization: 'Dermatology',
      experience: 10,
      phone: '+91-9876543213',
      email: 'dr.suresh@healthcare.com',
      location: 'Hyderabad, Telangana',
      rating: 4.6,
      totalReviews: 156,
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400',
      languages: ['Hindi', 'English', 'Telugu'],
      availableTime: 'Tue-Sat 9AM-6PM',
      consultationFee: 900
    },
    {
      id: '5',
      name: 'Meera Nair',
      qualification: 'MBBS, MD (Gynecology)',
      specialization: 'Gynecology',
      experience: 14,
      phone: '+91-9876543214',
      email: 'dr.meera@healthcare.com',
      location: 'Kochi, Kerala',
      rating: 4.8,
      totalReviews: 178,
      image: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=400',
      languages: ['Hindi', 'English', 'Malayalam'],
      availableTime: 'Mon-Fri 9AM-5PM',
      consultationFee: 1000
    },
    {
      id: '6',
      name: 'Vikram Singh',
      qualification: 'MBBS, MS (Orthopedics)',
      specialization: 'Orthopedics',
      experience: 16,
      phone: '+91-9876543215',
      email: 'dr.vikram@healthcare.com',
      location: 'Jaipur, Rajasthan',
      rating: 4.7,
      totalReviews: 134,
      image: 'https://images.pexels.com/photos/6129967/pexels-photo-6129967.jpeg?auto=compress&cs=tinysrgb&w=400',
      languages: ['Hindi', 'English', 'Rajasthani'],
      availableTime: 'Mon-Sat 10AM-6PM',
      consultationFee: 1100
    }
  ];

  const specialties = ['all', 'General Medicine', 'Cardiology', 'Pediatrics', 'Dermatology', 'Gynecology', 'Orthopedics'];
  const locations = ['all', 'Mumbai', 'Delhi', 'Ahmedabad', 'Hyderabad', 'Kochi', 'Jaipur'];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || doctor.specialization === selectedSpecialty;
    const matchesLocation = selectedLocation === 'all' || doctor.location.toLowerCase().includes(selectedLocation.toLowerCase());
    
    return matchesSearch && matchesSpecialty && matchesLocation;
  });

  const handleReviewClick = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setShowReviewModal(true);
  };

  return (
    <section id="doctors" className={`py-16 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Find Expert Doctors
          </h2>
          <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Connect with qualified healthcare professionals
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search doctors by name or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-xl border transition-colors duration-200 ${
                  darkMode
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-blue-500'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
              />
            </div>
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className={`px-4 py-3 rounded-xl border transition-colors duration-200 ${
                darkMode
                  ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                  : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            >
              <option value="all">All Specialties</option>
              {specialties.slice(1).map(specialty => (
                <option key={specialty} value={specialty}>{specialty}</option>
              ))}
            </select>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className={`px-4 py-3 rounded-xl border transition-colors duration-200 ${
                darkMode
                  ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                  : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
            >
              <option value="all">All Locations</option>
              {locations.slice(1).map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDoctors.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              darkMode={darkMode}
              onReviewClick={handleReviewClick}
            />
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              No doctors found matching your criteria. Try adjusting your search.
            </p>
          </div>
        )}
      </div>

      {/* Review Modal */}
      {showReviewModal && selectedDoctor && (
        <ReviewModal
          doctor={selectedDoctor}
          darkMode={darkMode}
          onClose={() => setShowReviewModal(false)}
        />
      )}
    </section>
  );
};

export default DoctorsSection;