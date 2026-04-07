import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PopularDestinations from './components/PopularDestinations';
import TravelersChoice from './components/TravelersChoice';
import TopPicks from './components/TopPicks';
import TravelStories from './components/TravelStories';
import RecentReviews from './components/RecentReviews';
import Footer from './components/Footer';
import DestinationDetail from './components/DestinationDetail';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <PopularDestinations />
      <TravelersChoice />
      <TopPicks />
      <TravelStories />
      <RecentReviews />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destination/:id" element={<DestinationDetail />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
