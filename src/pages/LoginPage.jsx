import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { KeyRound } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const success = login(email, password);
    if (success) {
      navigate('/'); // Send back to the catalog on success
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md border border-gray-200">
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="bg-indigo-100 p-3 rounded-full mb-3 text-indigo-600">
            <KeyRound size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">System Login</h2>
        </div>
        
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm text-center font-medium">{error}</div>}
        
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2 font-bold">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:border-indigo-500 transition"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2 font-bold">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:border-indigo-500 transition"
              required
            />
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700 font-bold transition shadow-sm">
            Sign In
          </button>
        </form>

        {/* Cheat sheet for testing */}
        <div className="mt-8 border-t pt-4 text-sm text-gray-600 bg-gray-50 p-4 rounded border">
          <p className="font-bold text-gray-800 mb-2">Test Credentials:</p>
          <div className="flex justify-between mb-1">
            <span>Admin:</span> <span className="font-mono text-indigo-600 font-bold">admin@book.com / admin123</span>
          </div>
          <div className="flex justify-between">
            <span>Client:</span> <span className="font-mono text-indigo-600 font-bold">client@book.com / user123</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;