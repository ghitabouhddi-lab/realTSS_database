import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import ProjectSidebar from '../Components/Projects/ProjectSidebar';
import ProjectDashboard from '../Components/Projects/ProjectDashboard';
import ProjectManagement from '../Components/Projects/ProjectManagement';
// You can add more components later for other sidebar links
// import NewProject from './NewProject';
// import ProjectDatabase from './ProjectDatabase';
import './Projects.css';

const Projects: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="projects-page">
      {/* Sidebar */}
      <ProjectSidebar
        collapsed={collapsed}
        open={true}
        onToggle={() => setCollapsed(!collapsed)}
      />

      {/* Main content */}
      <div className={`projects-content ${collapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="projects-header">
          <h1>Research Projects</h1>
          <p>Manage your academic research projects and data</p>
        </div>

        <div className="projects-main">
          <Routes>
            {/* Default route */}
            <Route index element={<ProjectDashboard />} />
            <Route path="manage" element={<ProjectManagement />} />
            {/* Example additional routes */}
            {/* <Route path="new" element={<NewProject />} /> */}
            {/* <Route path="database" element={<ProjectDatabase />} /> */}
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default Projects;