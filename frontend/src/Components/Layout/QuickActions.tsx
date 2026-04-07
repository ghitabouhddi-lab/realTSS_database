import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Plus,
  FolderOpen,
  FileText,
  BookOpen,
  Users,
  TrendingUp
} from 'lucide-react';
import './QuickActions.css';

const QuickActions: React.FC = () => {
  const userStr = localStorage.getItem('currentUser');
  const user = userStr ? JSON.parse(userStr) : null;
  const isSuperUser = user?.role === 'Super User';

  const quickActions = [
    {
      path: '/projects',
      label: 'My Projects',
      icon: FolderOpen,
      color: 'var(--success-green)'
    },
    {
      path: '/publications',
      label: 'Publications',
      icon: BookOpen,
      color: 'var(--warning-orange)'
    },
    // Database removed
    {
      path: '/collaborations',
      label: 'Collaborations',
      icon: Users,
      color: 'var(--primary-blue)'
    },
    {
      path: '/analytics',
      label: 'Analytics',
      icon: TrendingUp,
      color: 'var(--success-green)'
    }
  ];

  const visibleActions = quickActions.filter(action =>
    !action.requiresSuperUser || isSuperUser
  );

  return (
    <div className="quick-actions">
      <div className="quick-actions-container">
        <div className="quick-actions-header">
          <h3>Quick Actions</h3>
          <p className="text-muted">Access frequently used features</p>
        </div>
        <div className="quick-actions-grid">
          {visibleActions.map((action) => {
            const IconComponent = action.icon;
            return (
              <NavLink
                key={action.path}
                to={action.path}
                className="quick-action-item"
              >
                <div
                  className="action-icon"
                  style={{ backgroundColor: action.color }}
                >
                  <IconComponent size={20} color="white" />
                </div>
                <span className="action-label">{action.label}</span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;
