import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Hotel } from '../types';
import { getHotelById } from '../services/mockBackend';
import { Star, MapPin, Check, User } from 'lucide-react';

const HotelDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getHotelById(id).then(setHotel).finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!hotel) return <div className="p-10 text-center">Hotel not found</div>;

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(hotel.location)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Header Images */}
      <div className="max-w-7xl mx-auto pt-6 px-4">
        <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[400px] rounded-2xl overflow-hidden">
          <div className="col-span-2 row-span-2">
            <img src={hotel.images[0] || hotel.imageUrl} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Main" />
          </div>
          <div className="col-span-1 row-span-1">
            <img src={hotel.images[1] || hotel.imageUrl} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Gallery 1" />
          </div>
          <div className="col-span-1 row-span-1">
            <img src={hotel.images[2] || hotel.imageUrl} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Gallery 2" />
          </div>
          <div className="col-span-2 row-span-1 relative">
            <img src={hotel.images[0]} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Gallery 3" />
            <button className="absolute bottom-4 right-4 bg-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-gray-100">
               Show all photos
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Title Header */}
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{hotel.name}</h1>
                <div className="flex items-center text-gray-500 mt-2">
                  <MapPin className="w-4 h-4 mr-1" /> {hotel.location}
                </div>
              </div>
              <div className="flex flex-col items-end">
                 <div className="flex items-center bg-blue-600 text-white px-3 py-1 rounded-lg font-bold">
                    <Star className="w-4 h-4 mr-1 fill-current" /> {hotel.rating}
                 </div>
                 <span className="text-sm text-gray-500 mt-1">{hotel.reviews.length} reviews</span>
              </div>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Description */}
          <div>
            <h2 className="text-xl font-bold mb-4">About this hotel</h2>
            <p className="text-gray-700 leading-relaxed">{hotel.description}</p>
          </div>

          <hr className="border-gray-200" />

          {/* Amenities */}
          <div>
            <h2 className="text-xl font-bold mb-4">Popular Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {hotel.amenities.map(amenity => (
                <div key={amenity} className="flex items-center text-gray-700">
                  <Check className="w-5 h-5 text-green-500 mr-2" />
                  {amenity}
                </div>
              ))}
            </div>
          </div>

          <hr className="border-gray-200" />
          
          {/* Map */}
          <div>
             <h2 className="text-xl font-bold mb-4">Location</h2>
             <div className="w-full h-80 bg-gray-200 rounded-xl overflow-hidden shadow-sm">
                <iframe 
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  scrolling="no" 
                  marginHeight={0} 
                  marginWidth={0} 
                  src={mapSrc}
                  title="Hotel Location"
                ></iframe>
             </div>
             <p className="mt-2 text-sm text-gray-500 flex items-center"><MapPin className="w-4 h-4 mr-1"/> {hotel.location}</p>
          </div>

          <hr className="border-gray-200" />

          {/* Reviews */}
          <div>
            <h2 className="text-xl font-bold mb-6">Guest Reviews</h2>
            <div className="space-y-6">
              {hotel.reviews.map(review => (
                <div key={review.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-gray-500" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">{review.user}</div>
                        <div className="text-xs text-gray-500">{review.date}</div>
                      </div>
                    </div>
                    <div className="flex text-orange-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"{review.comment}"</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Sidebar Booking Card */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 sticky top-24">
            <div className="flex items-end gap-2 mb-6">
              <span className="text-3xl font-bold text-gray-900">${hotel.pricePerNight}</span>
              <span className="text-gray-500 mb-1">/ night</span>
            </div>

            <div className="space-y-4 mb-6">
              <div className="border rounded-lg p-3">
                <div className="text-xs text-gray-500 uppercase font-bold mb-1">Check-in</div>
                <input type="date" className="w-full outline-none text-gray-700" />
              </div>
              <div className="border rounded-lg p-3">
                <div className="text-xs text-gray-500 uppercase font-bold mb-1">Check-out</div>
                <input type="date" className="w-full outline-none text-gray-700" />
              </div>
              <div className="border rounded-lg p-3">
                <div className="text-xs text-gray-500 uppercase font-bold mb-1">Guests</div>
                <select className="w-full outline-none bg-white text-gray-700">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>2 Guests, 1 Child</option>
                </select>
              </div>
            </div>

            <button 
              onClick={() => navigate(`/checkout/hotel/${hotel.id}`)}
              className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl hover:bg-orange-600 transition-colors shadow-md"
            >
              Book Now
            </button>
            
            <p className="text-center text-xs text-gray-500 mt-4">You won't be charged yet</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;