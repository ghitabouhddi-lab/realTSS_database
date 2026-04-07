// File: src/Components/Projects/StudyManagement.tsx
import React from 'react';
import { FileText } from 'lucide-react';
import './StudyManagement.css';

const StudyManagement: React.FC = () => {
  return (
    <div className="study-management">
      {/* Header */}
      <div className="page-header">
        <h2>Study Management</h2>
        <p className="text-muted">Manage study protocols and related information</p>
      </div>

      {/* Main content */}
      <div className="card">
        <div className="card-body">
          <p>
            This section allows you to create and edit study protocols,
            track study progress, and manage study-related information.
          </p>

          {/* Example actions */}
          <div className="study-actions">
            <button>Create New Study</button>
            <button>View Study List</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyManagement;