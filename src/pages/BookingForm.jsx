import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getServiceById } from '../api/serviceCatalog';
import { getAvailableSlots, saveBooking } from '../api/bookingService';
import { AuthContext } from '../context/AuthContext';

const BookingForm = () => {
  const { serviceId } = useParams(); // Gets the ID from the URL
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [service, setService] = useState(null);
  const [date, setDate] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setService(getServiceById(serviceId));
  }, [serviceId]);

  // Every time the user picks a date, fetch the slots that aren't taken yet!
  useEffect(() => {
    if (date) {
      setAvailableSlots(getAvailableSlots(date, serviceId));
      setSelectedSlot(''); // Reset their time choice if they change the date
    }
  }, [date, serviceId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedSlot) return alert("Please select a time slot.");

    const bookingData = {
      serviceId: service.id,
      serviceName: service.name,
      userEmail: user.email,
      customerName: user.name,
      date,
      time: selectedSlot,
      price: service.price,
      notes
    };

    saveBooking(bookingData);
    alert("Appointment booked successfully!");
    navigate('/my-bookings');
  };

  if (!service) return <div className="p-8 text-center">Loading service details...</div>;

  // Get today's date in YYYY-MM-DD format to prevent past bookings
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="container mx-auto p-6 max-w-lg">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Complete Your Booking</h1>
      
      <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-lg mb-6">
        <h2 className="font-bold text-indigo-900 text-lg">{service.name}</h2>
        <p className="text-indigo-700">Duration: {service.duration} | ₱{service.price}</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border">
        <div className="mb-4">
          <label className="block text-gray-700 mb-2 font-bold">Select Date</label>
          <input 
            type="date" 
            min={today}
            value={date} 
            onChange={(e) => setDate(e.target.value)} 
            required 
            className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-indigo-500 cursor-pointer" 
          />
        </div>

        {date && (
          <div className="mb-6">
            <label className="block text-gray-700 mb-2 font-bold">Available Time Slots</label>
            {availableSlots.length === 0 ? (
              <p className="text-red-500 text-sm bg-red-50 p-2 rounded">Fully booked on this date. Please choose another.</p>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {availableSlots.map(slot => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2 rounded border text-sm font-bold transition ${
                      selectedSlot === slot 
                        ? 'bg-indigo-600 text-white border-indigo-600' 
                        : 'bg-white text-gray-700 border-gray-300 hover:border-indigo-400'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="mb-6">
          <label className="block text-gray-700 mb-2 font-bold">Additional Notes (Optional)</label>
          <textarea 
            value={notes} 
            onChange={(e) => setNotes(e.target.value)} 
            rows="3" 
            className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-indigo-500" 
            placeholder="E.g., Special requests, symptoms, etc."
          ></textarea>
        </div>

        <button type="submit" disabled={!date || !selectedSlot} className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700 font-bold disabled:bg-gray-400 transition">
          Confirm Appointment
        </button>
      </form>
    </div>
  );
};
export default BookingForm;