// A standard operating hours array
const TIME_SLOTS = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

export const getBookings = () => {
  const stored = localStorage.getItem('booking_records');
  return stored ? JSON.parse(stored) : [];
};

// CRUCIAL: Checks the database and removes time slots that are already booked!
export const getAvailableSlots = (date, serviceId) => {
  if (!date) return [];
  const allBookings = getBookings();
  
  // Find all taken times for this specific date and service
  const takenSlots = allBookings
    .filter(b => b.date === date && b.serviceId === serviceId && b.status !== 'Cancelled')
    .map(b => b.time);

  // Return only the slots that are NOT in the takenSlots array
  return TIME_SLOTS.filter(slot => !takenSlots.includes(slot));
};

export const saveBooking = (bookingData) => {
  const bookings = getBookings();
  const newBooking = {
    ...bookingData,
    id: `BKG-${Date.now()}`,
    bookedOn: new Date().toISOString(),
    status: 'Pending' // Admin will change this later
  };
  bookings.push(newBooking);
  localStorage.setItem('booking_records', JSON.stringify(bookings));
  return newBooking;
};

export const updateBookingStatus = (bookingId, newStatus) => {
  const bookings = getBookings();
  const updated = bookings.map(b => b.id === bookingId ? { ...b, status: newStatus } : b);
  localStorage.setItem('booking_records', JSON.stringify(updated));
  return updated;
};