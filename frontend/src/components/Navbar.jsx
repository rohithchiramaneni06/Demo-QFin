import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/qfin-logo.png';

function Navbar() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };
  
  return (
    <nav className="bg-gray-900 shadow-md px-6 py-4 flex justify-between items-center">
      {/* Logo & Title */}
      <div className="flex items-center space-x-2">
        <img src={logo} alt="QFIN" className="h-8" />
        <span className="text-2xl font-bold text-indigo-400">QFIN</span>
      </div>

      {/* Links */}
      <div className="space-x-6">
        <Link
          to="/home"
          className="text-gray-300 font-medium hover:text-indigo-400 transition"
        >
          Home
        </Link>
        <Link
          to="/create-portfolio"
          className="text-gray-300 font-medium hover:text-indigo-400 transition"
        >
          Create Portfolio
        </Link>
        <Link
          to="/comparison"
          className="text-gray-300 font-medium hover:text-indigo-400 transition"
        >
          Compare Portfolios
        </Link>
        <Link
          to="/about"
          className="text-gray-300 font-medium hover:text-indigo-400 transition"
        >
          About Us
        </Link>
        <Link
          to="/contact"
          className="text-gray-300 font-medium hover:text-indigo-400 transition"
        >
          Contact Us
        </Link>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
