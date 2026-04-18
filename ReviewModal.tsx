import React, { useState } from 'react';
import { X, Star, User } from 'lucide-react';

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

interface Review {
  id: string;
  patientName: string;
  rating: number;
  comment: string;
  date: string;
}

interface ReviewModalProps {
  doctor: Doctor;
  darkMode: boolean;
  onClose: () => void;
}

const ReviewModal: React.FC<ReviewModalProps> = ({ doctor, darkMode, onClose }) => {
  const [activeTab, setActiveTab] = useState<'reviews' | 'add'>('reviews');
  const [newReview, setNewReview] = useState({
    patientName: '',
    rating: 0,
    comment: '',
  });

  const reviews: Review[] = [
    {
      id: '1',
      patientName: 'Amit Sharma',
      rating: 5,
      comment: 'Excellent doctor! Very patient and thorough in explaining the condition. Highly recommend.',
      date: '2024-01-15'
    },
    {
      id: '2',
      patientName: 'Priya Patel',
      rating: 4,
      comment: 'Good consultation. The doctor was knowledgeable and provided helpful advice.',
      date: '2024-01-10'
    },
    {
      id: '3',
      patientName: 'Ravi Kumar',
      rating: 5,
      comment: 'Outstanding service! The doctor was very professional and caring.',
      date: '2024-01-05'
    }
  ];

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReview.patientName && newReview.rating > 0 && newReview.comment) {
      // In a real app, this would submit to the backend
      alert('Review submitted successfully!');
      setNewReview({ patientName: '', rating: 0, comment: '' });
      setActiveTab('reviews');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className={`max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl ${
        darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
      } shadow-2xl`}>
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h3 className="text-2xl font-bold">Dr. {doctor.name}</h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {doctor.specialization}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200`}
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4">
          <div className="flex space-x-4 border-b border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-2 px-1 border-b-2 transition-colors duration-200 ${
                activeTab === 'reviews'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              Reviews ({reviews.length})
            </button>
            <button
              onClick={() => setActiveTab('add')}
              className={`pb-2 px-1 border-b-2 transition-colors duration-200 ${
                activeTab === 'add'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              Add Review
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className={`p-4 rounded-lg ${
                  darkMode ? 'bg-gray-800' : 'bg-gray-50'
                }`}>
                  <div className="flex items-start space-x-3">
                    <div className="bg-gradient-to-r from-blue-500 to-green-500 p-2 rounded-full">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-semibold">{review.patientName}</h4>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {new Date(review.date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        {review.comment}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'add' && (
            <form onSubmit={handleSubmitReview} className="space-y-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Your Name
                </label>
                <input
                  type="text"
                  value={newReview.patientName}
                  onChange={(e) => setNewReview({ ...newReview, patientName: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 ${
                    darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                      : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                  required
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Rating
                </label>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setNewReview({ ...newReview, rating: i + 1 })}
                      className={`p-1 rounded transition-colors duration-200 ${
                        i < newReview.rating
                          ? 'text-yellow-400'
                          : 'text-gray-300 hover:text-yellow-400'
                      }`}
                    >
                      <Star className="h-8 w-8 fill-current" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Your Review
                </label>
                <textarea
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  rows={4}
                  className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 resize-none ${
                    darkMode
                      ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                      : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                  placeholder="Share your experience with Dr. ${doctor.name}..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
              >
                Submit Review
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;