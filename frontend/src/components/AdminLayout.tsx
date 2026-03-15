import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Video, 
  Users, 
  FileText, 
  MessageSquare, 
  LogOut,
  Settings,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'Manage Videos', path: '/admin/videos', icon: Video },
    { label: 'Manage Experts', path: '/admin/experts', icon: Users },
    { label: 'Manage Articles', path: '/admin/articles', icon: FileText },
    { label: 'Consultations', path: '/admin/consultations', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-800 bg-opacity-75 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 bg-blueprint w-64 text-white z-30 transform transition-transform duration-300 ease-in-out flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} md:relative`}>
        <div className="p-6 flex items-center justify-between">
          <Link to="/" className="text-2xl font-black tracking-tight flex items-center group">
               <span className="text-foundation group-hover:text-orange-400 transition mr-1">Bheti</span> 
               <span>Blueprint</span>
          </Link>
          <button className="md:hidden" onClick={() => setSidebarOpen(false)}>
            <X className="h-6 w-6 text-gray-300 hover:text-white" />
          </button>
        </div>
        
        <div className="px-6 py-2">
          <p className="text-xs text-blue-300 uppercase tracking-widest font-semibold">Admin Panel</p>
        </div>

        <nav className="flex-1 mt-6 px-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 rounded-xl transition-colors duration-200 ${
                  isActive 
                    ? 'bg-blue-800/50 text-foundation border-l-4 border-foundation font-bold' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon className={`h-5 w-5 mr-3 ${isActive ? 'text-foundation' : 'text-gray-400'}`} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-blue-800/50 space-y-2">
          <button className="flex items-center w-full px-4 py-3 text-gray-300 hover:bg-white/5 hover:text-white rounded-xl transition">
            <Settings className="h-5 w-5 mr-3 text-gray-400" />
            Settings
          </button>
          <button className="flex items-center w-full px-4 py-3 text-gray-300 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition">
            <LogOut className="h-5 w-5 mr-3 text-red-400/70" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content View */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-10 relative">
          <div className="flex items-center">
            <button 
              className="text-gray-500 hover:text-gray-700 md:hidden mr-4"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
            <h2 className="text-xl font-bold text-gray-800 hidden sm:block">
              {navItems.find(i => i.path === location.pathname)?.label || 'Admin Panel'}
            </h2>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-sm font-medium text-gray-700 hidden sm:block">
              Welcome, <span className="text-blueprint font-bold">Admin</span>
            </div>
            <div className="h-9 w-9 bg-foundation rounded-full flex items-center justify-center text-white font-bold shadow-sm">
              A
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
