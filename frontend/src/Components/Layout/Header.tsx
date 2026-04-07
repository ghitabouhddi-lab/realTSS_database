import React, { useState } from 'react';
import { LogIn, UserPlus, LogOut, Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Header.css';
import logo from '../../assets/logo2.jpeg';

const Header: React.FC = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState<any>(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        return JSON.parse(storedUser);
      } catch {
        localStorage.removeItem('user');
        return null;
      }
    }
    return null;
  });

  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const isLoggedIn = !!user;

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/';
  };

  return (
    <header className="header">
      <div className="header-container">

        {/* Left - Logo */}
        <div className="header-left">
          <div className="logo">
            <svg width="100" height="50" viewBox="0 0 50 50" fill="none">
              <image href={logo} x="0" y="0" width="50" height="50" preserveAspectRatio="xMidYMid meet" />
            </svg>
            <div className="organization-info">
              <h1 className="organization-name">RealTSS Management Hub</h1>
              <p className="organization-subtitle">Smart monitoring of research projects workflows</p>
            </div>
          </div>
        </div>

        {/* Right - Auth buttons */}
        <div className="header-right">
          <div className="header-actions">
            {isLoggedIn ? (
              <div className="user-menu">
                <span className="user-name">{user?.name}</span>
                <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                  <LogOut size={16} /> Logout
                </button>
              </div>
            ) : (
              <>
                <button className="btn btn-primary btn-sm" onClick={() => navigate('/login')}>
                  <LogIn size={16} /> Login
                </button>
                <button className="btn btn-outline btn-sm" onClick={() => navigate('/register')}>
                  <UserPlus size={16} /> Register
                </button>
              </>
            )}
          </div>

          <button className="mobile-menu-btn" onClick={() => setShowMobileMenu(!showMobileMenu)}>
            {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {showMobileMenu && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu">
            <div className="mobile-menu-header">
              <h3>Menu</h3>
              <button className="btn btn-outline btn-sm" onClick={() => setShowMobileMenu(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="mobile-menu-content">
              {!isLoggedIn ? (
                <>
                  <button className="btn btn-primary w-100 mb-2" onClick={() => navigate('/login')}>
                    <LogIn size={16} /> Login
                  </button>
                  <button className="btn btn-outline w-100" onClick={() => navigate('/register')}>
                    <UserPlus size={16} /> Register
                  </button>
                </>
              ) : (
                <>
                  <p className="text-muted">Logged in as {user?.name}</p>
                  <button className="btn btn-outline w-100" onClick={handleLogout}>
                    <LogOut size={16} /> Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;