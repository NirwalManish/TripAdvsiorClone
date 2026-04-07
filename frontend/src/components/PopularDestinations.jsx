import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Star, ChevronRight } from 'lucide-react';
import { popularDestinations } from '../data/mockData';

const DestinationCard = ({ destination }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="group relative rounded-xl overflow-hidden cursor-pointer flex-shrink-0 w-[260px] md:w-auto"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigate(`/destination/${destination.id}`)}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
        <img
          src={destination.image}
          alt={destination.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white text-lg font-bold">{destination.name}</h3>
          <div className="flex items-center gap-1 mt-1">
            <MapPin size={14} className="text-white/80" />
            <span className="text-white/80 text-sm">{destination.country}</span>
          </div>
          <div className="flex items-center gap-1 mt-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full mr-0.5 ${
                    i < Math.floor(destination.rating)
                      ? 'bg-[#00AA6C]'
                      : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
            <span className="text-white/80 text-xs ml-1">
              {destination.reviews.toLocaleString()} reviews
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const PopularDestinations = () => {
  return (
    <section className="py-12 md:py-16 max-w-[1280px] mx-auto px-4">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl md:text-[28px] font-bold text-gray-900">
            Dreaming of your next trip?
          </h2>
          <p className="text-gray-600 mt-1">Top destinations travelers love</p>
        </div>
        <button className="hidden md:flex items-center gap-1 text-sm font-semibold text-black hover:underline">
          See all destinations
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Desktop Grid */}
      <div className="hidden md:grid grid-cols-4 gap-4">
        {popularDestinations.slice(0, 8).map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>

      {/* Mobile Horizontal Scroll */}
      <div className="md:hidden flex gap-3 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
        {popularDestinations.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>

      <button className="md:hidden flex items-center gap-1 mt-4 text-sm font-semibold text-black">
        See all destinations
        <ChevronRight size={16} />
      </button>
    </section>
  );
};

export default PopularDestinations;
