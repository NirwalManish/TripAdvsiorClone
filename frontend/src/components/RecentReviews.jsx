import React from 'react';
import { Star, ThumbsUp, MapPin, Quote } from 'lucide-react';
import { recentReviews } from '../data/mockData';

const ReviewCard = ({ review }) => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3 mb-3">
        <img
          src={review.avatar}
          alt={review.userName}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-gray-900">{review.userName}</span>
            <span className="text-xs text-gray-400">{review.date}</span>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <MapPin size={12} className="text-gray-400" />
            <span className="text-xs text-gray-500">{review.location}</span>
          </div>
        </div>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-0.5 mb-2">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`w-3.5 h-3.5 rounded-full ${
              i < review.rating ? 'bg-[#00AA6C]' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>

      <h4 className="font-bold text-gray-900 text-sm mb-1.5">{review.title}</h4>
      <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">{review.text}</p>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
        <span className="text-xs text-gray-500 font-medium">
          Review of <span className="text-black font-semibold">{review.place}</span>
        </span>
        <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-black transition-colors">
          <ThumbsUp size={13} />
          <span>{review.helpful}</span>
        </button>
      </div>
    </div>
  );
};

const RecentReviews = () => {
  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-2xl md:text-[28px] font-bold text-gray-900">
            What travelers are saying
          </h2>
          <p className="text-gray-600 mt-1">Real reviews from real travelers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recentReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentReviews;
