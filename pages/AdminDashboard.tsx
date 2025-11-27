import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../App';
import { UserRole } from '../types';
import { useNavigate } from 'react-router-dom';
import { getAllBookings, getRevenueStats } from '../services/mockBackend';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard: React.FC = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState<any[]>([]);
  const [recentBookings, setRecentBookings] = useState<any[]>([]);

  useEffect(() => {
    if (!user || user.role !== UserRole.ADMIN) {
      navigate('/');
      return;
    }
    
    getRevenueStats().then(setStats);
    getAllBookings().then(b => setRecentBookings(b.slice(-5).reverse()));
  }, [user, navigate]);

  if (!user || user.role !== UserRole.ADMIN) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-96">
          <h2 className="text-lg font-semibold mb-4">Revenue by Category</h2>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 flex flex-col justify-center items-center">
              <span className="text-4xl font-bold text-blue-600">${stats.reduce((acc, curr) => acc + curr.value, 0)}</span>
              <span className="text-gray-600 mt-2">Total Revenue</span>
           </div>
           <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 flex flex-col justify-center items-center">
              <span className="text-4xl font-bold text-orange-600">{recentBookings.length * 15}</span>
              <span className="text-gray-600 mt-2">Active Users</span>
           </div>
           <div className="bg-green-50 p-6 rounded-xl border border-green-100 flex flex-col justify-center items-center">
              <span className="text-4xl font-bold text-green-600">124</span>
              <span className="text-gray-600 mt-2">Total Bookings</span>
           </div>
           <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 flex flex-col justify-center items-center">
              <span className="text-4xl font-bold text-purple-600">4.8</span>
              <span className="text-gray-600 mt-2">Avg Rating</span>
           </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
         <div className="overflow-x-auto">
           <table className="min-w-full divide-y divide-gray-200">
             <thead>
               <tr>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
               </tr>
             </thead>
             <tbody className="bg-white divide-y divide-gray-200">
               {recentBookings.map((b) => (
                 <tr key={b.id}>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">#{b.id}</td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{b.userId}</td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">{b.productType}</td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${b.totalPrice}</td>
                   <td className="px-6 py-4 whitespace-nowrap">
                     <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                       {b.status}
                     </span>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
