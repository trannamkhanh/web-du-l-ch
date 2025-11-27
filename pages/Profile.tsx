import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../App';
import { getUserBookings } from '../services/mockBackend';
import { Booking } from '../types';
import { useNavigate } from 'react-router-dom';
import { User, Package, Plane, Building } from 'lucide-react';

const Profile: React.FC = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    getUserBookings(user.id).then(setBookings);
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Account</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
             <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
               <User className="w-8 h-8"/>
             </div>
             <h2 className="font-bold text-lg">{user.name}</h2>
             <p className="text-gray-500 text-sm mb-4">{user.email}</p>
             <div className="text-left mt-6">
                <h3 className="font-semibold text-sm text-gray-400 uppercase tracking-wider mb-2">Preferences</h3>
                <div className="flex flex-wrap gap-2">
                  {user.preferences?.map(p => (
                    <span key={p} className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">{p}</span>
                  ))}
                </div>
             </div>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-6">Booking History</h2>
            {bookings.length === 0 ? (
              <p className="text-gray-500">You haven't made any bookings yet.</p>
            ) : (
              <div className="space-y-4">
                {bookings.map(booking => (
                  <div key={booking.id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                          {booking.productType === 'FLIGHT' ? <Plane className="w-6 h-6"/> : booking.productType === 'HOTEL' ? <Building className="w-6 h-6"/> : <Package className="w-6 h-6"/>}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 capitalize">
                             {booking.productType} Booking <span className="text-xs font-normal text-gray-500">#{booking.id}</span>
                          </div>
                          <div className="text-sm text-gray-500">{new Date(booking.date).toLocaleDateString()}</div>
                          <div className="text-sm font-medium text-gray-700">
                            {booking.productType === 'FLIGHT' ? booking.details.airline : booking.details.name}
                          </div>
                        </div>
                     </div>
                     <div className="text-right">
                       <div className="font-bold text-gray-900">${booking.totalPrice}</div>
                       <span className={`text-xs px-2 py-1 rounded-full ${booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                         {booking.status}
                       </span>
                     </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
