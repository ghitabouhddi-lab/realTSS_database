import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Database,
  FileText,
  BarChart3,
  FileSpreadsheet,
  ClipboardList
} from 'lucide-react';
import './ProjectSidebar.css';

interface ProjectSidebarProps {
  collapsed: boolean;
  open?: boolean;
  onToggle: () => void;
}

const ProjectSidebar: React.FC<ProjectSidebarProps> = ({ collapsed, open, onToggle }) => {

  const stats = { activeProjects: 5, totalData: '12.4 MB' };

  const menuItems = [
    { path: '/projects', label: 'Project Dashboard', icon: BarChart3 },
    { path: '/projects/manage', label: 'Project Management', icon: Database },
    { path: '/projects/study', label: 'Study Management', icon: FileText },
    { path: '/projects/samples', label: 'Sample Metadata', icon: FileText },
    { path: '/projects/data', label: 'Research Data', icon: FileSpreadsheet },
    { path: '/projects/reports', label: 'Research Reports', icon: ClipboardList }
  ];

  return (
    <aside className={`project-sidebar ${collapsed ? 'collapsed' : ''} ${open ? 'open' : ''}`}>
      
      {/* Header */}
      <div className="sidebar-header">
        {!collapsed && <h3 className="sidebar-title">Project Tools</h3>}
        <button className="sidebar-toggle" onClick={onToggle}>
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <ul className="sidebar-menu">
          {menuItems.map(item => {
            const IconComponent = item.icon;
            return (
              <li key={item.path} className="menu-item">
                <NavLink
                  to={item.path}
                  className="menu-link"
                  title={collapsed ? item.label : ''}  // ✅ tooltip on hover
                >
                  <IconComponent size={20} />
                  {!collapsed && (
                    <span className="menu-label">{item.label}</span>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="sidebar-footer">
          <div className="project-stats">
            <div className="stat-item">
              <span className="stat-label">Active Projects</span>
              <span className="stat-value">{stats.activeProjects}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Total Data</span>
              <span className="stat-value">{stats.totalData}</span>
            </div>
          </div>
        </div>
      )}

    </aside>
  );
};

export default ProjectSidebar;