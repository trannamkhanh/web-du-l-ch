import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Building, Map } from 'lucide-react';

const SearchTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'flight' | 'hotel' | 'tour'>('flight');
  const navigate = useNavigate();

  // Flight State
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  
  // Hotel State
  const [location, setLocation] = useState('');

  // Tour State
  const [destination, setDestination] = useState('');

  const handleSearch = () => {
    if (activeTab === 'flight') {
      navigate(`/flights?from=${from}&to=${to}`);
    } else if (activeTab === 'hotel') {
      navigate(`/hotels?location=${location}`);
    } else {
      navigate(`/tours?destination=${destination}`);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-xl p-6 max-w-4xl mx-auto -mt-24 relative z-10 border border-gray-100">
      <div className="flex space-x-6 border-b pb-4 mb-6">
        <button
          onClick={() => setActiveTab('flight')}
          className={`flex items-center space-x-2 pb-2 border-b-2 transition-colors ${activeTab === 'flight' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          <Plane className="w-5 h-5" />
          <span className="font-medium">Flights</span>
        </button>
        <button
          onClick={() => setActiveTab('hotel')}
          className={`flex items-center space-x-2 pb-2 border-b-2 transition-colors ${activeTab === 'hotel' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          <Building className="w-5 h-5" />
          <span className="font-medium">Hotels</span>
        </button>
        <button
          onClick={() => setActiveTab('tour')}
          className={`flex items-center space-x-2 pb-2 border-b-2 transition-colors ${activeTab === 'tour' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          <Map className="w-5 h-5" />
          <span className="font-medium">Tours</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        {activeTab === 'flight' && (
          <>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
              <input type="text" placeholder="NYC" value={from} onChange={e => setFrom(e.target.value)} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
              <input type="text" placeholder="London" value={to} onChange={e => setTo(e.target.value)} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input type="date" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
          </>
        )}

        {activeTab === 'hotel' && (
          <>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
              <input type="text" placeholder="Where are you going?" value={location} onChange={e => setLocation(e.target.value)} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Check-in</label>
              <input type="date" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
          </>
        )}

        {activeTab === 'tour' && (
          <>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
              <input type="text" placeholder="Search experiences..." value={destination} onChange={e => setDestination(e.target.value)} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input type="date" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
          </>
        )}

        <div className="md:col-span-1">
          <button onClick={handleSearch} className="w-full bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors shadow-lg">
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchTabs;
