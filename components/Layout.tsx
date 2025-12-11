import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Star, User, Info, Globe, Music2, LogOut } from 'lucide-react';
import { useUser } from '../UserContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { logout } = useUser();

  const navItems = [
    { label: 'Home', path: '/home', icon: <Home size={20} /> },
    { label: 'Search', path: '/search', icon: <Search size={20} /> },
    { label: 'Reviews', path: '/reviews', icon: <Star size={20} /> },
    { label: 'Resources', path: '/resources', icon: <Globe size={20} /> },
    { label: 'Profile', path: '/profile', icon: <User size={20} /> },
    { label: 'About', path: '/', icon: <Info size={20} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-studio-900 text-studio-text font-sans selection:bg-studio-accent selection:text-white">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-studio-900/80 backdrop-blur-md border-b border-studio-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-studio-accent to-studio-highlight rounded-xl flex items-center justify-center shadow-lg shadow-studio-accent/20">
                    <Music2 className="text-white" size={24} />
                </div>
                <span className="text-xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                WLD Studio
                </span>
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex gap-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                      isActive 
                        ? 'bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
                        : 'text-studio-subtext hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <button 
                onClick={logout}
                className="p-2 text-studio-subtext hover:text-red-400 hover:bg-red-400/10 rounded-full transition"
                title="Log Out"
            >
                <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-studio-800 border-t border-studio-700 pb-safe z-50">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
             const isActive = location.pathname === item.path;
             return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center w-full h-full ${
                  isActive ? 'text-studio-accent' : 'text-studio-subtext'
                }`}
              >
                {item.icon}
                <span className="text-[10px] mt-1">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <footer className="bg-studio-800 py-10 border-t border-studio-700 mt-auto hidden md:block">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-studio-accent to-studio-highlight">WLD Studio</h2>
            <div className="flex justify-center gap-6 mb-8 text-studio-subtext">
                <Link to="/" className="hover:text-white">About</Link>
                <Link to="/resources" className="hover:text-white">Resources</Link>
                <Link to="/profile" className="hover:text-white">Join the Community</Link>
            </div>
            <p className="text-studio-subtext text-sm">© 2024 WLD Studio. Empowering artists with data & soul.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;