import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Projects from './pages/Projects';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Redirect root to /projects */}
        <Route path="/" element={<Navigate to="/projects" />} />
        
        {/* Projects route with nested routes */}
        <Route path="/projects/*" element={<Projects />} />

        {/* Optional: 404 */}
        <Route path="*" element={<div>Page Not Found</div>} />
      </Routes>
    </Router>
  );
};

export default App;