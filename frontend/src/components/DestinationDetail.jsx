import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Star, Heart, Share2, Camera, ChevronRight, Calendar, Users, Clock, ThumbsUp } from 'lucide-react';
import { popularDestinations, topHotels, topRestaurants, recentReviews } from '../data/mockData';

const RatingCircles = ({ rating, size = 'sm' }) => {
  const circleSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`${circleSize} rounded-full border-[1.5px] ${
            i < Math.floor(rating)
              ? 'bg-[#00AA6C] border-[#00AA6C]'
              : 'bg-white border-gray-300'
          }`}
        />
      ))}
    </div>
  );
};

const DestinationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const destination = popularDestinations.find(d => d.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Destination not found</h2>
          <button onClick={() => navigate('/')} className="text-[#00AA6C] font-medium hover:underline">
            Go back home
          </button>
        </div>
      </div>
    );
  }

  const tabs = ['Overview', 'Hotels', 'Restaurants', 'Things to Do', 'Reviews'];

  const thingsToDo = [
    { name: 'City Walking Tour', price: '$45', rating: 4.8, reviews: 2341, image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&q=80' },
    { name: 'Food & Wine Experience', price: '$89', rating: 4.9, reviews: 1876, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80' },
    { name: 'Museum Pass', price: '$35', rating: 4.7, reviews: 3245, image: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=400&q=80' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-[1280px] mx-auto px-4">
          <div className="flex items-center h-[56px] gap-4">
            <button onClick={() => navigate('/')} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft size={20} />
            </button>
            <h1 className="font-bold text-lg">{destination.name}</h1>
            <div className="flex items-center gap-2 ml-auto">
              <button
                onClick={() => setLiked(!liked)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Heart size={20} className={liked ? 'fill-red-500 text-red-500' : 'text-gray-700'} />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Share2 size={20} className="text-gray-700" />
              </button>
            </div>
          </div>
          {/* Tabs */}
          <div className="flex gap-0 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.toLowerCase()
                    ? 'border-black text-black'
                    : 'border-transparent text-gray-500 hover:text-black'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-[400px] overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 max-w-[1280px] mx-auto">
          <div className="flex items-center gap-1 mb-2">
            <MapPin size={16} className="text-white/80" />
            <span className="text-white/80 text-sm">{destination.country}</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-3">{destination.name}</h2>
          <div className="flex items-center gap-3">
            <RatingCircles rating={destination.rating} size="md" />
            <span className="text-white text-sm">{destination.reviews.toLocaleString()} reviews</span>
          </div>
        </div>
        <button className="absolute bottom-6 right-6 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium hover:bg-white transition-colors">
          <Camera size={16} />
          See all photos
        </button>
      </div>

      {/* Content */}
      <div className="max-w-[1280px] mx-auto px-4 py-8">
        {/* Quick Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gray-50 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <Calendar size={18} className="text-[#00AA6C]" />
              <span className="font-semibold text-sm">Best time to visit</span>
            </div>
            <p className="text-sm text-gray-600">April to October for the best weather and outdoor activities.</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <Users size={18} className="text-[#00AA6C]" />
              <span className="font-semibold text-sm">Good for</span>
            </div>
            <p className="text-sm text-gray-600">Couples, families, solo travelers, and food enthusiasts.</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={18} className="text-[#00AA6C]" />
              <span className="font-semibold text-sm">Suggested duration</span>
            </div>
            <p className="text-sm text-gray-600">4-7 days to see the top attractions and experience local culture.</p>
          </div>
        </div>

        {/* Top Hotels */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xl font-bold">Where to stay in {destination.name}</h3>
            <button className="text-sm font-semibold text-black hover:underline flex items-center gap-1">
              See all <ChevronRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {topHotels.map((hotel) => (
              <div key={hotel.id} className="group cursor-pointer">
                <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                  <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  {hotel.badge && (
                    <div className="absolute top-3 left-3 bg-[#F2B203] text-black text-xs font-bold px-2.5 py-1 rounded-full">
                      {hotel.badge}
                    </div>
                  )}
                </div>
                <div className="mt-2">
                  <h4 className="font-bold text-sm group-hover:underline">{hotel.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <RatingCircles rating={hotel.rating} />
                    <span className="text-xs text-gray-500">{hotel.reviews.toLocaleString()}</span>
                  </div>
                  <p className="text-sm font-semibold mt-1">From {hotel.price}<span className="text-gray-500 font-normal"> /night</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Things to Do */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xl font-bold">Top things to do</h3>
            <button className="text-sm font-semibold text-black hover:underline flex items-center gap-1">
              See all <ChevronRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {thingsToDo.map((activity, idx) => (
              <div key={idx} className="group cursor-pointer flex gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={activity.image} alt={activity.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm group-hover:underline">{activity.name}</h4>
                  <div className="flex items-center gap-1 mt-1">
                    <RatingCircles rating={activity.rating} />
                    <span className="text-xs text-gray-500">{activity.reviews.toLocaleString()}</span>
                  </div>
                  <p className="text-sm font-semibold mt-1.5">from {activity.price}<span className="text-gray-500 font-normal"> per adult</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xl font-bold">What travelers are saying</h3>
            <button className="text-sm font-semibold text-black hover:underline flex items-center gap-1">
              Write a review <ChevronRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentReviews.map((review) => (
              <div key={review.id} className="border border-gray-100 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <img src={review.avatar} alt={review.userName} className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <span className="font-semibold text-sm">{review.userName}</span>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className={`w-3 h-3 rounded-full ${i < review.rating ? 'bg-[#00AA6C]' : 'bg-gray-200'}`} />
                  ))}
                </div>
                <h4 className="font-bold text-sm mb-1">{review.title}</h4>
                <p className="text-sm text-gray-600 line-clamp-3">{review.text}</p>
                <button className="flex items-center gap-1 mt-3 text-xs text-gray-500 hover:text-black transition-colors">
                  <ThumbsUp size={12} /> Helpful ({review.helpful})
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;
