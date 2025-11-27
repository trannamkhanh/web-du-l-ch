import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ProductType, Flight, Hotel, Tour } from '../types';
import { getFlights, getHotels, getTours, createBooking } from '../services/mockBackend';
import { AuthContext } from '../App';
import { ShieldCheck, CreditCard } from 'lucide-react';

const Checkout: React.FC = () => {
  const { type, id } = useParams<{ type: string; id: string }>();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [item, setItem] = useState<Flight | Hotel | Tour | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      // In a real app, we would have getById endpoints. 
      // Here we fetch all and find (inefficient but works for mock).
      let found: any = null;
      if (type === 'flight') {
        const res = await getFlights();
        found = res.find(f => f.id === id);
      } else if (type === 'hotel') {
        const res = await getHotels();
        found = res.find(h => h.id === id);
      } else if (type === 'tour') {
        const res = await getTours();
        found = res.find(t => t.id === id);
      }
      setItem(found);
      setLoading(false);
    };
    fetchItem();
  }, [type, id]);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("Please log in to complete your booking.");
      return;
    }
    setProcessing(true);
    
    // Simulate API Call
    if (item) {
      const price = 'price' in item ? item.price : item.pricePerNight;
      
      const pType = type === 'flight' ? ProductType.FLIGHT : type === 'hotel' ? ProductType.HOTEL : ProductType.TOUR;
      
      await createBooking({
        userId: user.id,
        productType: pType,
        productId: item.id,
        date: new Date().toISOString(),
        totalPrice: price,
        details: item
      });

      alert("Booking Confirmed!");
      navigate('/profile');
    }
    setProcessing(false);
  };

  if (loading) return <div className="p-8 text-center">Loading booking details...</div>;
  if (!item) return <div className="p-8 text-center">Item not found.</div>;

  const price = 'price' in item ? item.price : (item as Hotel).pricePerNight;

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Review & Pay</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <h2 className="text-xl font-semibold mb-4">Your Booking</h2>
               <div className="flex gap-4">
                  {'imageUrl' in item && (
                    <img src={(item as any).imageUrl} className="w-24 h-24 object-cover rounded-lg" alt="Thumbnail"/>
                  )}
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">
                      {'name' in item ? (item as any).name : `${(item as Flight).airline} Flight ${(item as Flight).flightNumber}`}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      {'location' in item ? (item as Hotel).location : 'destination' in item ? (item as any).destination : `${(item as Flight).departure} to ${(item as Flight).destination}`}
                    </p>
                    <div className="mt-2 text-blue-600 font-bold text-xl">${price}</div>
                  </div>
               </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                 <CreditCard className="w-5 h-5"/> Payment Details
              </h2>
              <form onSubmit={handlePayment} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Cardholder Name</label>
                  <input required type="text" className="mt-1 w-full border border-gray-300 rounded-md p-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Card Number</label>
                  <input required type="text" placeholder="0000 0000 0000 0000" className="mt-1 w-full border border-gray-300 rounded-md p-2" />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700">Expiry</label>
                    <input required type="text" placeholder="MM/YY" className="mt-1 w-full border border-gray-300 rounded-md p-2" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700">CVC</label>
                    <input required type="text" placeholder="123" className="mt-1 w-full border border-gray-300 rounded-md p-2" />
                  </div>
                </div>
                <button 
                  type="submit" 
                  disabled={processing}
                  className={`w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors mt-4 ${processing ? 'opacity-50' : ''}`}
                >
                  {processing ? 'Processing...' : `Pay $${price}`}
                </button>
              </form>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="md:col-span-1">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <div className="flex flex-col items-center text-center space-y-4">
                 <ShieldCheck className="w-12 h-12 text-green-500" />
                 <h3 className="font-semibold">Secure Payment</h3>
                 <p className="text-sm text-gray-500">Your information is encrypted and secure.</p>
               </div>
               <div className="border-t my-4"></div>
               <ul className="text-sm text-gray-600 space-y-2">
                 <li>✓ No booking fees</li>
                 <li>✓ 24/7 Customer Support</li>
                 <li>✓ Free cancellation (select items)</li>
               </ul>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
