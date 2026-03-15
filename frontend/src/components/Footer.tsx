import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="inline-block mb-6">
            <Logo className="h-16" showText={true} light={true} />
          </Link>
          <p className="text-sm leading-relaxed">
            Empowering you with the knowledge to build your dream home successfully and cost-effectively.
          </p>
        </div>
        
        <div>
          <h4 className="text-lg font-bold text-white mb-6">Platform</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/videos" className="hover:text-foundation transition">Educational Videos</Link></li>
            <li><Link to="/experts" className="hover:text-foundation transition">Expert Directory</Link></li>
            <li><Link to="/articles" className="hover:text-foundation transition">Guides & Blogs</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-white mb-6">Company</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/consultation" className="hover:text-foundation transition">Consultation</Link></li>
            <li><Link to="/login" className="hover:text-foundation transition">Admin Access</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-white mb-6">Contact</h4>
          <p className="text-sm mb-4">Email: support@bhetiblueprint.com</p>
          <p className="text-sm">Phone: +91 98765 43210</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} Bheti & Blueprint. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
