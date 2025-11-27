import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Tour } from '../types';
import { getTourById } from '../services/mockBackend';
import { Star, MapPin, Clock, Calendar, CheckCircle } from 'lucide-react';

const TourDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getTourById(id).then(setTour).finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!tour) return <div className="p-10 text-center">Tour not found</div>;

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(tour.destination)}&t=&z=10&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Hero Image */}
      <div className="relative h-[500px]">
        <img src={tour.imageUrl} alt={tour.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-2">{tour.name}</h1>
            <div className="flex items-center gap-6 text-lg">
              <span className="flex items-center"><MapPin className="w-5 h-5 mr-2" /> {tour.destination}</span>
              <span className="flex items-center"><Clock className="w-5 h-5 mr-2" /> {tour.duration}</span>
              <span className="flex items-center text-orange-400"><Star className="w-5 h-5 mr-2 fill-current" /> {tour.rating}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 space-y-8">
          {/* Overview */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
             <h2 className="text-2xl font-bold mb-4">Overview</h2>
             <p className="text-gray-700 leading-relaxed text-lg">{tour.description}</p>
             
             <div className="mt-6">
               <h3 className="font-semibold mb-3">Highlights</h3>
               <div className="flex flex-wrap gap-2">
                 {tour.activities.map(act => (
                   <span key={act} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">{act}</span>
                 ))}
               </div>
             </div>
          </div>

          {/* Map */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
             <h2 className="text-2xl font-bold mb-4">Destination Map</h2>
             <div className="w-full h-80 bg-gray-200 rounded-xl overflow-hidden shadow-sm">
                <iframe 
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  scrolling="no" 
                  marginHeight={0} 
                  marginWidth={0} 
                  src={mapSrc}
                  title="Tour Destination"
                ></iframe>
             </div>
          </div>

          {/* Itinerary */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold mb-6">Itinerary</h2>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
              {tour.itinerary.map((day, index) => (
                <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-blue-500 text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    {index + 1}
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="font-bold text-gray-900">{day}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Card */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-24">
             <div className="mb-6">
                <span className="text-gray-500">Starting from</span>
                <div className="text-4xl font-bold text-blue-600">${tour.price}</div>
                <div className="text-sm text-green-600 font-medium mt-1 flex items-center">
                   <CheckCircle className="w-4 h-4 mr-1"/> Best Price Guarantee
                </div>
             </div>

             <div className="space-y-4 mb-6">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Select Date</label>
                   <div className="relative">
                      <input type="date" className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500" />
                   </div>
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Travelers</label>
                   <select className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                      <option>1 Adult</option>
                      <option>2 Adults</option>
                      <option>Family (2 Adults, 2 Kids)</option>
                   </select>
                </div>
             </div>

             <button 
                onClick={() => navigate(`/checkout/tour/${tour.id}`)}
                className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl hover:bg-orange-600 transition-colors shadow-md"
             >
                Book This Tour
             </button>
             
             <div className="mt-6 pt-6 border-t text-sm text-gray-500 space-y-2">
                <div className="flex justify-between">
                   <span>Service Fee</span>
                   <span>$0</span>
                </div>
                <div className="flex justify-between">
                   <span>Tax included</span>
                   <span>Yes</span>
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TourDetails;