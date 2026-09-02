import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const roleColor = {
    ADMIN: 'bg-red-100 text-red-700',
    ANALYST: 'bg-blue-100 text-blue-700',
    VIEWER: 'bg-green-100 text-green-700',
  };

  return (
    <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      <h1 className="text-lg font-bold text-gray-800">
        Finance Dashboard
      </h1>
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">
          {user?.name}
        </span>
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${roleColor[user?.role]}`}>
          {user?.role}
        </span>
        <button
          onClick={handleLogout}
          className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-lg transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;