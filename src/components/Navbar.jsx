import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CalendarDays, User } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-700 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <CalendarDays size={24} />
          <span>QuickBook Systems</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-indigo-200 font-medium">Services</Link>
          {user?.role === 'admin' && <Link to="/admin" className="bg-indigo-900 px-3 py-1 rounded">Admin Panel</Link>}
          {user && <Link to="/my-bookings" className="hover:text-indigo-200 font-medium">My Bookings</Link>}
          
          <div className="border-l border-indigo-500 pl-6 flex items-center gap-4">
            {user ? (
              <>
                <div className="flex items-center gap-2 text-sm bg-indigo-800 px-3 py-1 rounded-full"><User size={16} />{user.name}</div>
                <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded text-sm font-bold hover:bg-red-600 transition">Logout</button>
              </>
            ) : (
              <Link to="/login" className="bg-white text-indigo-700 px-4 py-1 rounded font-bold hover:bg-gray-100 transition">Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;