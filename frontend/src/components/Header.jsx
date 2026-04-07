import React, { useState, useEffect, useRef } from 'react';
import { Search, Hotel, Compass, UtensilsCrossed, Plane, Home, Heart, Bell, User, Menu, X, Globe, ChevronDown } from 'lucide-react';
import { searchSuggestions } from '../data/mockData';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('searchAll');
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
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredSuggestions = searchSuggestions.filter(s =>
    s.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white shadow-md'
            : 'bg-black'
        }`}
      >
        {/* Top bar */}
        <div className="max-w-[1280px] mx-auto px-4">
          <div className="flex items-center justify-between h-[56px]">
            {/* Logo */}
            <div className="flex items-center gap-1 cursor-pointer">
              <svg width="28" height="28" viewBox="0 0 32 32" className="flex-shrink-0">
                <circle cx="16" cy="16" r="16" fill="#34E0A1" />
                <circle cx="11" cy="15" r="4" fill="white" />
                <circle cx="21" cy="15" r="4" fill="white" />
                <circle cx="11" cy="15" r="2" fill="#1A1A1A" />
                <circle cx="21" cy="15" r="2" fill="#1A1A1A" />
                <path d="M8 22 Q16 28 24 22" stroke="#F2B203" strokeWidth="2" fill="none" />
              </svg>
              <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-black' : 'text-white'}`}>
                tripadvisor
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              <button className={`px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white/80 hover:bg-white/10'
              }`}>
                Discover
              </button>
              <button className={`px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white/80 hover:bg-white/10'
              }`}>
                Trips
              </button>
              <button className={`px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white/80 hover:bg-white/10'
              }`}>
                Review
              </button>
              <button className={`p-2 rounded-full transition-colors ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white/80 hover:bg-white/10'
              }`}>
                <Bell size={18} />
              </button>
              <button className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium border transition-colors ${
                isScrolled
                  ? 'text-black border-gray-300 hover:bg-gray-50'
                  : 'text-white border-white/30 hover:bg-white/10'
              }`}>
                <User size={16} />
                Sign in
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X size={24} className={isScrolled ? 'text-black' : 'text-white'} />
              ) : (
                <Menu size={24} className={isScrolled ? 'text-black' : 'text-white'} />
              )}
            </button>
          </div>

          {/* Category Tabs - visible when scrolled */}
          {isScrolled && (
            <div className="flex items-center gap-0 border-t border-gray-100 overflow-x-auto scrollbar-hide">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                      activeTab === tab.id
                        ? 'border-black text-black'
                        : 'border-transparent text-gray-500 hover:text-black hover:border-gray-300'
                    }`}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-white md:hidden">
          <div className="flex items-center justify-between p-4 border-b">
            <span className="text-xl font-bold">tripadvisor</span>
            <button onClick={() => setMobileMenuOpen(false)}>
              <X size={24} />
            </button>
          </div>
          <div className="p-4 space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-left hover:bg-gray-50"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileMenuOpen(false);
                  }}
                >
                  <Icon size={20} className="text-gray-600" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
            <div className="border-t pt-4 mt-4">
              <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-gray-50">
                <Heart size={20} className="text-gray-600" />
                <span className="font-medium">Trips</span>
              </button>
              <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-gray-50">
                <Bell size={20} className="text-gray-600" />
                <span className="font-medium">Notifications</span>
              </button>
              <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-gray-50">
                <User size={20} className="text-gray-600" />
                <span className="font-medium">Sign in</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
