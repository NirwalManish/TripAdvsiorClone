import React from 'react';
import { Clock, ChevronRight, BookOpen } from 'lucide-react';
import { travelStories } from '../data/mockData';

const StoryCard = ({ story, featured = false }) => {
  if (featured) {
    return (
      <div className="group relative rounded-2xl overflow-hidden cursor-pointer col-span-2 row-span-2">
        <div className="relative h-full min-h-[400px]">
          <img
            src={story.image}
            alt={story.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className="inline-block bg-[#34E0A1] text-black text-xs font-bold px-3 py-1 rounded-full mb-3">
              {story.category}
            </span>
            <h3 className="text-white text-2xl font-bold leading-snug mb-2">
              {story.title}
            </h3>
            <p className="text-white/80 text-sm mb-3 line-clamp-2">{story.excerpt}</p>
            <div className="flex items-center gap-3">
              <span className="text-white/70 text-xs">{story.author}</span>
              <span className="text-white/40">·</span>
              <div className="flex items-center gap-1 text-white/70">
                <Clock size={12} />
                <span className="text-xs">{story.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group cursor-pointer">
      <div className="relative rounded-xl overflow-hidden aspect-[16/10]">
        <img
          src={story.image}
          alt={story.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm text-black text-xs font-bold px-2.5 py-1 rounded-full">
            {story.category}
          </span>
        </div>
      </div>
      <div className="mt-3">
        <h3 className="font-bold text-gray-900 group-hover:underline line-clamp-2 leading-snug">
          {story.title}
        </h3>
        <div className="flex items-center gap-3 mt-2">
          <span className="text-gray-500 text-xs">{story.author}</span>
          <span className="text-gray-300">·</span>
          <div className="flex items-center gap-1 text-gray-500">
            <Clock size={12} />
            <span className="text-xs">{story.readTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const TravelStories = () => {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-[1280px] mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <BookOpen size={20} className="text-gray-700" />
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Travel Stories</span>
            </div>
            <h2 className="text-2xl md:text-[28px] font-bold text-gray-900">
              Get inspired for your next trip
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-1 text-sm font-bold text-black hover:underline">
            See all stories
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:grid grid-cols-4 gap-4">
          <StoryCard story={travelStories[0]} featured />
          <div className="col-span-2 grid grid-rows-2 gap-4">
            <StoryCard story={travelStories[1]} />
            <StoryCard story={travelStories[2]} />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden space-y-6">
          {travelStories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TravelStories;
