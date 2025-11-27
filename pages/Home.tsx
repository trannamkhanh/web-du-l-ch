import React, { useEffect, useState } from 'react';
import SearchTabs from '../components/SearchTabs';
import { Hotel, Tour } from '../types';
import { getHotels, getTours } from '../services/mockBackend';
import { Link } from 'react-router-dom';
import { Star, MapPin, ChevronRight, ChevronLeft, Globe } from 'lucide-react';

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    title: "Discover the World",
    subtitle: "Book flights, hotels, and tours at the best prices."
  },
  {
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=2070&q=80",
    title: "Experience Vietnam",
    subtitle: "From Ha Long Bay to the Mekong Delta."
  },
  {
    image: "https://images.unsplash.com/photo-1499856871940-a09627c6dcf6?auto=format&fit=crop&w=2070&q=80",
    title: "Romantic Getaways",
    subtitle: "Paris, Venice, and more await you."
  }
];

const POPULAR_DESTINATIONS = [
  { name: 'Vietnam', image: 'https://images.unsplash.com/photo-1559599101-f09722fb2948?auto=format&fit=crop&w=800&q=80', query: 'Vietnam' },
  { name: 'Japan', image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80', query: 'Japan' },
  { name: 'France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80', query: 'France' },
  { name: 'USA', image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80', query: 'USA' },
  { name: 'Indonesia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80', query: 'Indonesia' },
  { name: 'Italy', image: 'https://images.unsplash.com/photo-1529260830199-42c42dda5f3d?auto=format&fit=crop&w=800&q=80', query: 'Italy' },
];

const Home: React.FC = () => {
  const [popularHotels, setPopularHotels] = useState<Hotel[]>([]);
  const [popularTours, setPopularTours] = useState<Tour[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    getHotels().then(res => {
      if (res && Array.isArray(res)) setPopularHotels(res.slice(0, 4));
    });
    getTours().then(res => {
      if (res && Array.isArray(res)) setPopularTours(res.slice(0, 3));
    });

    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Carousel */}
      <div className="relative h-[550px] w-full overflow-hidden">
        {HERO_SLIDES.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transform scale-105 transition-transform duration-[10s]"
              style={{ backgroundImage: `url("${slide.image}")` }}
            ></div>
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          </div>
        ))}
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4 z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg tracking-tight animate-fade-in-up">
            {HERO_SLIDES[currentSlide].title}
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl drop-shadow-md font-light animate-fade-in-up delay-100">
            {HERO_SLIDES[currentSlide].subtitle}
          </p>
        </div>

        {/* Carousel Controls */}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm transition-all">
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm transition-all">
          <ChevronRight className="w-8 h-8" />
        </button>
        
        {/* Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
          {HERO_SLIDES.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${idx === currentSlide ? 'bg-white w-8' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 pb-16">
        <SearchTabs />

        {/* Popular Destinations */}
        <section className="max-w-7xl mx-auto mt-20">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 flex items-center">
                <Globe className="w-6 h-6 mr-2 text-blue-600" /> 
                Popular Worldwide
              </h2>
              <p className="text-gray-500 mt-1">Start your journey with these top destinations</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {POPULAR_DESTINATIONS.map((dest) => (
              <Link to={`/hotels?location=${dest.query}`} key={dest.name} className="group relative rounded-xl overflow-hidden aspect-[3/4] shadow-md hover:shadow-xl transition-all">
                <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                  <span className="text-white font-bold text-lg">{dest.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Trending Destinations / Tours */}
        <section className="max-w-7xl mx-auto mt-20">
          <div className="flex justify-between items-center mb-8">
             <div>
               <h2 className="text-3xl font-bold text-gray-900">Trending Tours</h2>
               <p className="text-gray-500 mt-1">Explore our most popular packages</p>
             </div>
             <Link to="/tours" className="text-blue-600 font-semibold hover:text-blue-800 flex items-center group">
               See all <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"/>
             </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularTours.map(tour => (
              <Link to={`/tours/${tour.id}`} key={tour.id} className="group block bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
                <div className="h-56 overflow-hidden relative">
                  <img src={tour.imageUrl} alt={tour.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-sm font-bold text-gray-800 flex items-center shadow-sm">
                    <Star className="w-4 h-4 text-orange-400 mr-1 fill-current" /> {tour.rating}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-blue-600 mb-2 font-medium">
                    <MapPin className="w-4 h-4 mr-1" /> {tour.destination}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{tour.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tour.activities?.slice(0, 2).map((act, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">{act}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                    <span className="text-sm text-gray-500">{tour.duration}</span>
                    <span className="text-xl font-bold text-blue-600">${tour.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Recommended Hotels */}
        <section className="max-w-7xl mx-auto mt-20">
          <div className="flex justify-between items-center mb-8">
             <div>
               <h2 className="text-3xl font-bold text-gray-900">Stay at Top Hotels</h2>
               <p className="text-gray-500 mt-1">Comfort and luxury at the best rates</p>
             </div>
             <Link to="/hotels" className="text-blue-600 font-semibold hover:text-blue-800 flex items-center group">
               See all <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"/>
             </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {popularHotels.map(hotel => (
               <Link to={`/hotels/${hotel.id}`} key={hotel.id} className="group block bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
                 <div className="h-48 overflow-hidden">
                   <img src={hotel.imageUrl} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                 </div>
                 <div className="p-5">
                    <h3 className="font-bold text-gray-900 truncate text-lg group-hover:text-blue-600 transition-colors">{hotel.name}</h3>
                    <p className="text-sm text-gray-500 truncate mb-3 flex items-center">
                       <MapPin className="w-3 h-3 mr-1" /> {hotel.location}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex text-orange-400">
                        {[...Array(5)].map((_, i) => (
                           <Star key={i} className={`w-3 h-3 ${i < hotel.stars ? 'fill-current' : 'text-gray-300'}`} />
                        ))}
                      </div>
                      <div className="text-right">
                         <span className="block text-xs text-gray-400">from</span>
                         <span className="font-bold text-gray-900 text-lg">${hotel.pricePerNight}</span>
                      </div>
                    </div>
                 </div>
               </Link>
             ))}
          </div>
        </section>

        {/* Promo Banner */}
        <section className="max-w-7xl mx-auto mt-20">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-transparent z-10"></div>
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Beach" className="w-full h-64 md:h-80 object-cover" />
            <div className="absolute inset-0 z-20 flex flex-col justify-center px-8 md:px-16">
              <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-4">LIMITED OFFER</span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Summer Paradise Sale</h2>
              <p className="text-blue-100 max-w-lg text-lg mb-8">Plan your perfect summer getaway now and save up to 50% on selected beach resorts and island tours.</p>
              <Link to="/tours" className="bg-white text-blue-900 font-bold py-3 px-8 rounded-full hover:bg-blue-50 transition-colors w-fit shadow-lg">
                Explore Deals
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;