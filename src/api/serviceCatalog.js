const defaultServices = [
  { id: 's1', name: "Medical Consultation", price: 500, duration: "1 Hour", type: "Clinic" },
  { id: 's2', name: "Studio Photoshoot", price: 1500, duration: "2 Hours", type: "Studio" },
  { id: 's3', name: "Hair Rebonding & Treatment", price: 2000, duration: "3 Hours", type: "Salon" }
];

export const getServices = () => {
  const stored = localStorage.getItem('booking_services');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('booking_services', JSON.stringify(defaultServices));
  return defaultServices;
};

export const getServiceById = (id) => {
  return getServices().find(service => service.id === id);
};