import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  BarChart3, 
  FolderOpen, 
  BookOpen, 
  Users, 
  TrendingUp,
  Home
} from 'lucide-react';
import './Navigation.css';

const Navigation: React.FC = () => {
  const navigationItems = [
    {
      path: '/overview',
      label: 'Overview',
      icon: Home,
      description: 'Dashboard and system overview'
    },
    {
      path: '/projects',
      label: 'Projects',
      icon: FolderOpen,
      description: 'Research project management'
    },
    {
      path: '/publications',
      label: 'Publications',
      icon: BookOpen,
      description: 'Academic papers and journals'
    },
    {
      path: '/collaborations',
      label: 'Collaborations',
      icon: Users,
      description: 'Research partnerships and teams'
    },
    {
      path: '/analytics',
      label: 'Analytics',
      icon: TrendingUp,
      description: 'Research metrics and insights'
    }
  ];

  return (
    <nav className="navigation">
      <div className="navigation-container">
        <ul className="nav-list">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <li key={item.path} className="nav-item">
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'active' : ''}`
                  }
                  title={item.description}
                >
                  <IconComponent size={20} />
                  <span className="nav-label">{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
