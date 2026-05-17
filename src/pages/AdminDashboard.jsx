import { useState, useEffect } from 'react';
import { getBookings, updateBookingStatus } from '../api/bookingService';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => setBookings(getBookings()), []);

  const handleStatusChange = (id, status) => {
    setBookings(updateBookingStatus(id, status));
  };

  const filteredBookings = bookings.filter(b => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = b.id.toLowerCase().includes(searchLower) || b.customerName.toLowerCase().includes(searchLower);
    const matchesStatus = filterStatus === 'All' || b.status === filterStatus;
    return matchesSearch && matchesStatus;
  }).sort((a, b) => new Date(a.date) - new Date(b.date)); // Sort by upcoming dates

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Confirmed': return 'bg-blue-100 text-blue-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Booking Management</h1>
      
      <div className="bg-white p-4 rounded-lg shadow-sm border mb-6 flex flex-col md:flex-row gap-4">
        <input type="text" placeholder="Search ID or Customer Name..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="flex-1 border p-2 rounded focus:outline-none focus:border-indigo-500"/>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="border p-2 rounded focus:outline-none font-medium">
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-4 text-sm font-bold text-gray-700">Date & Time</th>
              <th className="p-4 text-sm font-bold text-gray-700">Customer Details</th>
              <th className="p-4 text-sm font-bold text-gray-700">Service</th>
              <th className="p-4 text-sm font-bold text-gray-700">Status Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map(b => (
              <tr key={b.id} className="border-b hover:bg-gray-50">
                <td className="p-4">
                  <p className="font-bold text-gray-800">{b.date}</p>
                  <p className="text-sm text-indigo-600 font-bold">{b.time}</p>
                </td>
                <td className="p-4">
                  <p className="font-bold">{b.customerName}</p>
                  <p className="text-xs text-gray-500 font-mono">{b.id}</p>
                </td>
                <td className="p-4 text-sm">{b.serviceName}</td>
                <td className="p-4">
                  <select value={b.status} onChange={(e) => handleStatusChange(b.id, e.target.value)} className={`py-1 px-2 rounded text-xs font-bold border outline-none cursor-pointer ${getStatusColor(b.status)}`}>
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default AdminDashboard;