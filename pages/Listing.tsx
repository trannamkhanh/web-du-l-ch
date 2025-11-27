import React, { useEffect, useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Flight, Hotel, Tour, ProductType } from '../types';
import { getFlights, getHotels, getTours } from '../services/mockBackend';
import { Plane, MapPin, Star, Filter } from 'lucide-react';

interface ListingProps {
  type: ProductType;
}

const Listing: React.FC<ListingProps> = ({ type }) => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<(Flight | Hotel | Tour)[]>([]);
  
  // Filters
  const [maxPrice, setMaxPrice] = useState(2000);

  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      let results: any[] = [];
      try {
        if (type === ProductType.FLIGHT) {
          results = await getFlights({ 
            from: queryParams.get('from') || '', 
            to: queryParams.get('to') || '' 
          });
        } else if (type === ProductType.HOTEL) {
          results = await getHotels(queryParams.get('location') || '');
        } else {
          results = await getTours(queryParams.get('destination') || '');
        }
        setData(Array.isArray(results) ? results : []);
      } catch (e) {
        console.error("Failed to fetch data", e);
        setData([]);
      }
      setLoading(false);
    };
    fetchData();
  }, [location.search, type]);

  const filteredData = data.filter((item: any) => {
    const price = 'price' in item ? item.price : item.pricePerNight;
    return price <= maxPrice;
  });

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
              <div className="flex items-center gap-2 mb-6 border-b pb-4">
                <Filter className="w-5 h-5 text-blue-600"/>
                <h3 className="font-bold text-gray-800">Filter Results</h3>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Price: ${maxPrice}
                </label>
                <input 
                  type="range" 
                  min="0" 
                  max="2000" 
                  step="50"
                  value={maxPrice} 
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>$0</span>
                  <span>$2000+</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results List */}
          <div className="flex-1">
             <h2 className="text-2xl font-bold text-gray-800 mb-6 capitalize flex items-center">
               {type.toLowerCase()} Results
               <span className="ml-3 text-sm font-normal text-gray-500 bg-gray-200 px-2 py-1 rounded-full">{filteredData.length} found</span>
             </h2>
             
             {loading ? (
               <div className="space-y-4">
                 {[1, 2, 3].map(i => <div key={i} className="h-40 bg-gray-200 rounded-xl animate-pulse"></div>)}
               </div>
             ) : (
               <div className="space-y-6">
                 {filteredData.length === 0 ? (
                   <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
                     <p className="text-gray-500 text-lg">No results found matching your criteria.</p>
                     <button onClick={() => setMaxPrice(2000)} className="mt-4 text-blue-600 font-medium hover:underline">Reset Filters</button>
                   </div>
                 ) : (
                   filteredData.map((item: any) => (
                     <ResultCard key={item.id} item={item} type={type} />
                   ))
                 )}
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ResultCard: React.FC<{ item: any; type: ProductType }> = ({ item, type }) => {
  const navigate = useNavigate();

  const handleBook = () => {
    // Navigate to details page for Hotels/Tours, or direct checkout for Flights
    if (type === ProductType.HOTEL) navigate(`/hotels/${item.id}`);
    else if (type === ProductType.TOUR) navigate(`/tours/${item.id}`);
    else navigate(`/checkout/flight/${item.id}`);
  };

  if (type === ProductType.FLIGHT) {
    const flight = item as Flight;
    return (
      <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col md:flex-row justify-between items-center border border-gray-100">
        <div className="flex-1 w-full">
          <div className="flex items-center gap-4 mb-4">
            {flight.logo && <img src={flight.logo} alt={flight.airline} className="w-8 h-8 rounded-full" />}
            <span className="font-bold text-lg text-gray-900">{flight.airline}</span>
            <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 border border-gray-200">{flight.flightNumber}</span>
          </div>
          <div className="flex items-center justify-between md:justify-start md:gap-12 text-gray-700">
             <div className="text-center md:text-left">
               <div className="text-2xl font-semibold">{new Date(flight.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
               <div className="text-sm text-gray-500 font-medium">{flight.departure}</div>
             </div>
             <div className="flex flex-col items-center px-4">
               <span className="text-xs text-gray-400 mb-1">{flight.duration}</span>
               <div className="w-24 md:w-32 h-px bg-gray-300 relative flex items-center justify-center">
                 <Plane className="w-4 h-4 text-blue-500 absolute rotate-90" />
                 <div className="w-1.5 h-1.5 bg-gray-300 rounded-full absolute left-0"></div>
                 <div className="w-1.5 h-1.5 bg-gray-300 rounded-full absolute right-0"></div>
               </div>
               <span className="text-xs text-gray-400 mt-1">{flight.stops === 0 ? 'Direct' : `${flight.stops} Stop`}</span>
             </div>
             <div className="text-center md:text-right">
               <div className="text-2xl font-semibold">{new Date(flight.arrivalTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
               <div className="text-sm text-gray-500 font-medium">{flight.destination}</div>
             </div>
          </div>
        </div>
        <div className="mt-6 md:mt-0 md:ml-8 text-right w-full md:w-auto border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-8 flex flex-row md:flex-col justify-between items-center md:items-end">
          <div className="text-2xl font-bold text-blue-600 md:mb-2">${flight.price}</div>
          <button onClick={handleBook} className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-sm">
            Select
          </button>
        </div>
      </div>
    );
  } else {
    // Hotel & Tour shared layout
    const isHotel = type === ProductType.HOTEL;
    const data = item as (Hotel | Tour);
    return (
      <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row overflow-hidden border border-gray-100 group">
        <div className="md:w-72 h-48 md:h-auto flex-shrink-0 overflow-hidden relative">
          <img src={data.imageUrl} alt={data.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="p-6 flex-1 flex flex-col justify-between">
           <div>
             <div className="flex justify-between items-start">
               <div>
                 <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{data.name}</h3>
                 <div className="flex items-center text-sm text-gray-500 mt-1">
                   <MapPin className="w-4 h-4 mr-1 text-gray-400" />
                   {isHotel ? (data as Hotel).location : (data as Tour).destination}
                 </div>
               </div>
               <div className="flex items-center bg-blue-50 px-2 py-1 rounded-lg text-blue-700 font-bold text-sm">
                  <Star className="w-3 h-3 mr-1 fill-current" /> {data.rating}
               </div>
             </div>
             <p className="text-gray-500 text-sm mt-3 line-clamp-2">
               {isHotel ? (data as Hotel).description : (data as Tour).description}
             </p>
             <div className="mt-4 flex flex-wrap gap-2">
               {(isHotel ? (data as Hotel).amenities : (data as Tour).activities)?.slice(0, 4).map((tag, i) => (
                 <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md border border-gray-200">{tag}</span>
               ))}
             </div>
           </div>
           <div className="flex items-end justify-between mt-6">
              <div className="text-sm text-gray-500">
                {isHotel ? 'Price per night' : 'Per person'}
              </div>
              <div className="flex items-center gap-4">
                 <div className="text-2xl font-bold text-blue-600">
                   ${'price' in data ? data.price : (data as Hotel).pricePerNight}
                 </div>
                 <button onClick={handleBook} className="bg-blue-50 text-blue-600 hover:bg-blue-100 font-bold py-2 px-6 rounded-lg transition-colors">
                   View Details
                 </button>
              </div>
           </div>
        </div>
      </div>
    );
  }
};

export default Listing;