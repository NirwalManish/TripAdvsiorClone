import React from 'react';
import { Award, ChevronRight } from 'lucide-react';
import { travelersChoiceAwards } from '../data/mockData';

const AwardCard = ({ award }) => {
  return (
    <div className="group relative rounded-2xl overflow-hidden cursor-pointer">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={award.image}
          alt={award.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        
        {/* Award Badge */}
        <div className="absolute top-4 left-4">
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
            style={{ backgroundColor: award.color, color: '#000' }}
          >
            <Award size={14} />
            Travelers' Choice {award.year}
          </div>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-1">
            {award.subtitle}
          </p>
          <h3 className="text-white text-xl font-bold leading-snug">
            {award.title}
          </h3>
          <div className="flex items-center gap-1 mt-3 text-white/80 text-sm font-medium group-hover:text-white transition-colors">
            See the list
            <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </div>
  );
};

const TravelersChoice = () => {
  return (
    <section className="py-12 md:py-16 bg-[#FAF1ED]">
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Award size={24} className="text-[#F2B203]" />
              <span className="text-sm font-bold text-[#F2B203] uppercase tracking-wider">Travelers' Choice</span>
            </div>
            <h2 className="text-2xl md:text-[32px] font-bold text-gray-900">
              Best of the Best
            </h2>
            <p className="text-gray-600 mt-2 max-w-lg">
              Among our top 1% of places, stays, eats, and experiences—decided by you.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {travelersChoiceAwards.map((award) => (
            <AwardCard key={award.id} award={award} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TravelersChoice;
