import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white text-gray-800 shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <Logo className="h-14" showText={true} />
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`${isActive('/') ? 'text-foundation font-bold' : 'text-gray-600 font-medium'} hover:text-foundation transition duration-200`}
            >
              Home
            </Link>
            <Link 
              to="/videos" 
              className={`${isActive('/videos') ? 'text-foundation font-bold' : 'text-gray-600 font-medium'} hover:text-foundation transition duration-200`}
            >
              Videos
            </Link>
            <Link 
              to="/experts" 
              className={`${isActive('/experts') ? 'text-foundation font-bold' : 'text-gray-600 font-medium'} hover:text-foundation transition duration-200`}
            >
              Experts
            </Link>
            <Link 
              to="/articles" 
              className={`${isActive('/articles') ? 'text-foundation font-bold' : 'text-gray-600 font-medium'} hover:text-foundation transition duration-200`}
            >
              Articles
            </Link>
            <Link 
              to="/admin" 
              className={`${isActive('/admin') ? 'text-foundation font-bold' : 'text-gray-600 font-medium'} hover:text-foundation transition duration-200`}
            >
              Dashboard
            </Link>
            
            <Link 
              to="/consultation" 
              className="bg-foundation text-white px-6 py-2.5 rounded-full font-bold hover:bg-orange-600 transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Talk to an Expert
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
