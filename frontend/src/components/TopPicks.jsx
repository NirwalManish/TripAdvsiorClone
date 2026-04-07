import React, { useState } from 'react';
import { Star, Heart, ChevronRight, MapPin } from 'lucide-react';
import { topHotels, topRestaurants } from '../data/mockData';

const RatingCircles = ({ rating }) => {
  const fullCircles = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-3.5 h-3.5 rounded-full border-[1.5px] ${
            i < fullCircles
              ? 'bg-[#00AA6C] border-[#00AA6C]'
              : i === fullCircles && hasHalf
              ? 'bg-gradient-to-r from-[#00AA6C] from-50% to-white to-50% border-[#00AA6C]'
              : 'bg-white border-gray-300'
          }`}
        />
      ))}
    </div>
  );
};

const HotelCard = ({ hotel }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group cursor-pointer">
      <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white transition-colors shadow-sm"
        >
          <Heart
            size={18}
            className={liked ? 'fill-red-500 text-red-500' : 'text-gray-700'}
          />
        </button>
        {hotel.badge && (
          <div className="absolute top-3 left-3 bg-[#F2B203] text-black text-xs font-bold px-2.5 py-1 rounded-full">
            {hotel.badge}
          </div>
        )}
      </div>
      <div className="mt-3">
        <h3 className="font-bold text-gray-900 group-hover:underline">{hotel.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <RatingCircles rating={hotel.rating} />
          <span className="text-sm text-gray-500">{hotel.reviews.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1 mt-1">
          <MapPin size={13} className="text-gray-400" />
          <span className="text-sm text-gray-600">{hotel.location}</span>
        </div>
        <p className="text-sm font-semibold mt-1.5">
          From <span className="text-black">{hotel.price}</span>
          <span className="text-gray-500 font-normal"> /night</span>
        </p>
      </div>
    </div>
  );
};

const RestaurantCard = ({ restaurant }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group cursor-pointer">
      <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white transition-colors shadow-sm"
        >
          <Heart
            size={18}
            className={liked ? 'fill-red-500 text-red-500' : 'text-gray-700'}
          />
        </button>
      </div>
      <div className="mt-3">
        <h3 className="font-bold text-gray-900 group-hover:underline">{restaurant.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <RatingCircles rating={restaurant.rating} />
          <span className="text-sm text-gray-500">{restaurant.reviews.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1 mt-1">
          <span className="text-sm text-gray-600">{restaurant.cuisine}</span>
          <span className="text-gray-300">·</span>
          <span className="text-sm text-gray-600">{restaurant.priceLevel}</span>
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <MapPin size={13} className="text-gray-400" />
          <span className="text-sm text-gray-500">{restaurant.location}</span>
        </div>
      </div>
    </div>
  );
};

const TopPicks = () => {
  const [activeCategory, setActiveCategory] = useState('hotels');

  return (
    <section className="py-12 md:py-16 max-w-[1280px] mx-auto px-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-[28px] font-bold text-gray-900">
          Top picks for your next trip
        </h2>
      </div>

      {/* Category Toggle */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setActiveCategory('hotels')}
          className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
            activeCategory === 'hotels'
              ? 'bg-black text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Hotels
        </button>
        <button
          onClick={() => setActiveCategory('restaurants')}
          className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
            activeCategory === 'restaurants'
              ? 'bg-black text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Restaurants
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {activeCategory === 'hotels'
          ? topHotels.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)
          : topRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
      </div>

      <div className="mt-8 text-center">
        <button className="inline-flex items-center gap-1 text-sm font-bold text-black border-2 border-black rounded-full px-6 py-2.5 hover:bg-black hover:text-white transition-colors">
          See all {activeCategory === 'hotels' ? 'hotels' : 'restaurants'}
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
};

export default TopPicks;
