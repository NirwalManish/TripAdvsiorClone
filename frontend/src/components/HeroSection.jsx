import React, { useState, useRef, useEffect } from 'react';
import { Search, Hotel, Compass, UtensilsCrossed, Plane, Home, Sparkles } from 'lucide-react';
import { searchSuggestions } from '../data/mockData';

const HeroSection = () => {
  const [activeTab, setActiveTab] = useState('searchAll');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);

  const tabs = [
    { id: 'searchAll', label: 'Search All', icon: Search },
    { id: 'hotels', label: 'Hotels', icon: Hotel },
    { id: 'thingsToDo', label: 'Things to Do', icon: Compass },
    { id: 'restaurants', label: 'Restaurants', icon: UtensilsCrossed },
    { id: 'flights', label: 'Flights', icon: Plane },
    { id: 'vacationRentals', label: 'Vacation Rentals', icon: Home },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredSuggestions = searchSuggestions.filter(s =>
    s.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getPlaceholder = () => {
    switch (activeTab) {
      case 'hotels': return 'Hotel name or destination';
      case 'thingsToDo': return 'Attraction, activity, or destination';
      case 'restaurants': return 'Restaurant or destination';
      case 'flights': return 'Where to?';
      case 'vacationRentals': return 'Destination for vacation rental';
      default: return 'Places to go, things to do, hotels...';
    }
  };

  return (
    <section className="relative bg-black text-white min-h-[520px] flex flex-col items-center justify-center pt-[56px]">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80"
          alt="Travel destination"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 text-center">
        <h1 className="text-[44px] md:text-[56px] font-bold mb-2 leading-tight tracking-tight">
          Where to?
        </h1>

        {/* Search Tabs */}
        <div className="flex items-center justify-center gap-0 mt-6 mb-4 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium whitespace-nowrap rounded-full transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-black'
                    : 'text-white/80 hover:bg-white/15'
                }`}
              >
                <Icon size={16} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div className="relative max-w-[720px] mx-auto" ref={searchRef}>
          <div className="relative flex items-center bg-white rounded-full shadow-2xl overflow-hidden">
            <Search size={20} className="absolute left-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder={getPlaceholder()}
              className="w-full pl-12 pr-28 py-4 text-black text-base placeholder:text-gray-400 focus:outline-none rounded-full"
            />
            <button className="absolute right-2 bg-[#34E0A1] hover:bg-[#2BC88E] text-black font-bold px-6 py-2.5 rounded-full transition-colors text-sm">
              Search
            </button>
          </div>

          {/* Search Suggestions Dropdown */}
          {showSuggestions && searchQuery.length > 0 && (
            <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-2xl overflow-hidden z-20">
              {filteredSuggestions.length > 0 ? (
                filteredSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    className="flex items-center gap-3 w-full px-4 py-3 text-left text-gray-800 hover:bg-gray-50 transition-colors"
                    onClick={() => {
                      setSearchQuery(suggestion);
                      setShowSuggestions(false);
                    }}
                  >
                    <Search size={16} className="text-gray-400 flex-shrink-0" />
                    <span className="text-sm">{suggestion}</span>
                  </button>
                ))
              ) : (
                <div className="px-4 py-3 text-sm text-gray-500">No results found</div>
              )}
            </div>
          )}
        </div>

        {/* AI Trip Builder Teaser */}
        <div className="mt-8 inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-5 py-2.5 border border-white/20 cursor-pointer hover:bg-white/20 transition-colors">
          <Sparkles size={18} className="text-[#34E0A1]" />
          <span className="text-sm font-medium">Build a trip in minutes with AI</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
