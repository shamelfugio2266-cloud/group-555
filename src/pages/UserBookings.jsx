import { useState, useEffect, useContext } from 'react';
import { getBookings } from '../api/bookingService';
import { AuthContext } from '../context/AuthContext';
import { Calendar, Clock, MapPin } from 'lucide-react';

const UserBookings = () => {
  const { user } = useContext(AuthContext);
  const [myBookings, setMyBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    // Fetch all bookings and filter ONLY the ones belonging to this specific user
    const allBookings = getBookings();
    const userBookings = allBookings.filter(b => b.userEmail === user.email);
    
    // Sort them so the most recent/upcoming dates are at the top
    userBookings.sort((a, b) => new Date(a.date) - new Date(b.date));
    setMyBookings(userBookings);
  }, [user.email]);

  // Apply Search and Filter logic
  const filteredBookings = myBookings.filter(b => {
    const matchesSearch = b.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) || b.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || b.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Confirmed': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Completed': return 'bg-green-100 text-green-800 border-green-300';
      case 'Cancelled': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">My Appointments</h1>
      
      {/* Search and Filter Controls */}
      <div className="bg-white p-4 rounded-lg shadow-sm border mb-6 flex flex-col md:flex-row gap-4">
        <input 
          type="text" 
          placeholder="Search by Service or Booking ID..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 border border-gray-300 p-2 rounded focus:outline-none focus:border-indigo-500"
        />
        <select 
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-300 p-2 rounded focus:outline-none focus:border-indigo-500 font-medium"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-sm border text-center text-gray-500">
            No appointments found matching your criteria.
          </div>
        ) : (
          filteredBookings.map(booking => (
            <div key={booking.id} className="bg-white p-6 rounded-lg shadow-sm border flex flex-col md:flex-row justify-between md:items-center gap-4 hover:border-indigo-300 transition">
              
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-xl font-bold text-gray-800">{booking.serviceName}</h2>
                  <span className={`py-1 px-3 rounded-full text-xs font-bold border ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                </div>
                
                <div className="flex flex-col md:flex-row gap-4 text-sm text-gray-600 font-medium mt-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} className="text-indigo-500" />
                    <span>{new Date(booking.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} className="text-indigo-500" />
                    <span>{booking.time}</span>
                  </div>
                </div>

                {booking.notes && (
                  <div className="mt-3 text-sm text-gray-500 italic bg-gray-50 p-2 rounded border border-gray-100">
                    " {booking.notes} "
                  </div>
                )}
              </div>

              <div className="text-right flex flex-col items-start md:items-end border-t md:border-t-0 pt-4 md:pt-0">
                <p className="text-xs text-gray-400 font-mono mb-1">ID: {booking.id}</p>
                <p className="text-xl font-black text-indigo-700">₱{booking.price}</p>
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UserBookings;