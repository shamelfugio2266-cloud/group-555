import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getServices } from '../api/serviceCatalog';
import { Clock } from 'lucide-react';

const Catalog = () => {
  const [services, setServices] = useState([]);

  useEffect(() => setServices(getServices()), []);

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Available Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((svc) => (
          <div key={svc.id} className="bg-white p-6 rounded-lg shadow-sm border flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded uppercase tracking-wider">{svc.type}</span>
              <h2 className="text-xl font-bold text-gray-800 mt-2 mb-2">{svc.name}</h2>
              <div className="flex items-center gap-1 text-gray-500 text-sm mb-4"><Clock size={16} /> {svc.duration}</div>
              <p className="text-2xl font-black text-gray-900 mb-6">₱{svc.price}</p>
            </div>
            <Link to={`/book/${svc.id}`} className="w-full block text-center bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 font-bold transition">
              Book Appointment
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Catalog;