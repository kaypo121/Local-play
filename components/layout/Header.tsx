
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const GamepadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/><path d="M6 12h4m-2-2v4m5-1a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm3-2a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"/></svg>
);

const NavItem: React.FC<{ to: string, children: React.ReactNode }> = ({ to, children }) => {
    const activeClass = "bg-gray-700 text-cyan-400";
    const inactiveClass = "text-gray-300 hover:bg-gray-800 hover:text-white";
    return (
        <NavLink 
            to={to} 
            className={({ isActive }) => `${isActive ? activeClass : inactiveClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}
        >
            {children}
        </NavLink>
    );
};

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <header className="bg-gray-800 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex-shrink-0 flex items-center gap-2 text-cyan-400">
                <GamepadIcon />
                <span className="font-bold text-xl">LocalPlay</span>
            </NavLink>
            <nav className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <NavItem to="/clans">Clans</NavItem>
                <NavItem to="/events">Events</NavItem>
                <NavItem to="/marketplace">Marketplace</NavItem>
                <NavItem to="/resources">Resources</NavItem>
                {user.role === 'admin' && <NavItem to="/admin">Admin</NavItem>}
              </div>
            </nav>
          </div>
          <div className="flex items-center">
            <div className="relative">
              <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-400">
                <img className="h-8 w-8 rounded-full" src={user.avatarUrl} alt="User avatar" />
                <span className="hidden sm:inline text-white font-medium">{user.displayName}</span>
              </button>
              {menuOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-gray-700 ring-1 ring-black ring-opacity-5">
                  <NavLink to="/profile" className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-600 w-full text-left" onClick={() => setMenuOpen(false)}>Your Profile</NavLink>
                  <button onClick={handleLogout} className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-600 w-full text-left">Sign out</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
