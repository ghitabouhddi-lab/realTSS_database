import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Navigation from './Navigation';
import QuickActions from './QuickActions';
import './Layout.css';

const Layout: React.FC = () => {
  return (
    <div className="layout">
      <Header />
      <Navigation />
      <QuickActions />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;