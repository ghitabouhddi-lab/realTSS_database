import React, { useState, useEffect } from 'react';
import { PlusCircle, List, Search, Edit2, Trash2 } from 'lucide-react';
import './ProjectManagement.css';

interface Project {
  id: number;
  name: string;
  description?: string;
  pi?: string;
  organization?: string;
  department?: string;
  project_eLab_id?: string;
  medinsight_project_id?: string;
}

const API_URL = 'http://localhost:8000/api/projects';

const ProjectManagement: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeTab, setActiveTab] = useState<'create' | 'list' | 'search' | 'update'>('create');
  const [formData, setFormData] = useState<Partial<Project>>({});
  const [searchData, setSearchData] = useState({ name: '', pi: '' });
  const [message, setMessage] = useState('');

  // Fetch all projects
  const fetchProjects = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProjects(data.projects || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (activeTab === 'list' || activeTab === 'update') fetchProjects();
  }, [activeTab]);

  // Create Project
  const createProject = async () => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) setMessage('Project created successfully!');
      setFormData({});
    } catch (err) {
      console.error(err);
      setMessage('Error creating project');
    }
  };

  // Update Project
  const updateProject = async (project: Project) => {
    const newName = prompt('Enter new project name', project.name);
    if (!newName) return;

    await fetch(`${API_URL}/${project.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...project, name: newName }),
    });
    fetchProjects();
    setMessage('Project updated successfully!');
  };

  // Delete Project
  const deleteProject = async (id: number) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchProjects();
    setMessage('Project deleted successfully!');
  };

  // Search Project
  const searchProjects = async () => {
    const query = new URLSearchParams(searchData as any).toString();
    const res = await fetch(`${API_URL}/search?${query}`);
    const data = await res.json();
    setProjects(data.projects || []);
  };

  return (
    <div className="project-management">
      {/* Navbar */}
      <div className="pm-navbar">
        <button onClick={() => setActiveTab('create')}><PlusCircle size={16}/> Create Project</button>
        <button onClick={() => setActiveTab('list')}><List size={16}/> List Projects</button>
        <button onClick={() => setActiveTab('search')}><Search size={16}/> Search Project</button>
        <button onClick={() => setActiveTab('update')}><Edit2 size={16}/> Update/Delete Project</button>
      </div>

      {message && <div className="pm-message">{message}</div>}

      {/* Create Project Form */}
      {activeTab === 'create' && (
        <div className="pm-form">
          <label>Project Name</label>
          <input type="text" value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} />

          <label>Description</label>
          <textarea value={formData.description || ''} onChange={e => setFormData({ ...formData, description: e.target.value })} />

          <label>Project PI</label>
          <input type="text" value={formData.pi || ''} onChange={e => setFormData({ ...formData, pi: e.target.value })} />

          <label>Organization</label>
          <input type="text" value={formData.organization || ''} onChange={e => setFormData({ ...formData, organization: e.target.value })} />

          <label>Department</label>
          <input type="text" value={formData.department || ''} onChange={e => setFormData({ ...formData, department: e.target.value })} />

          <label>Project eLab ID</label>
          <input type="text" value={formData.project_eLab_id || ''} onChange={e => setFormData({ ...formData, project_eLab_id: e.target.value })} />

          <label>MedInsight Project ID</label>
          <input type="text" value={formData.medinsight_project_id || ''} onChange={e => setFormData({ ...formData, medinsight_project_id: e.target.value })} />

          <button className="submit-btn" onClick={createProject}>Create Project</button>
        </div>
      )}

      {/* Search Project Form */}
      {activeTab === 'search' && (
        <div className="pm-form">
          {/* Search inputs */}
          <label>Project Name</label>
          <input
            type="text"
            value={searchData.name}
            onChange={e => setSearchData({ ...searchData, name: e.target.value })}
          />

          <label>Project PI</label>
          <input
            type="text"
            value={searchData.pi}
            onChange={e => setSearchData({ ...searchData, pi: e.target.value })}
          />

          <button className="submit-btn" onClick={searchProjects}>Search</button>

          {/* Display all fields of matching projects */}
          {projects.map(p => (
            <div key={p.id} className="project-item">
              <p><strong>Name:</strong> {p.name}</p>
              <p><strong>Description:</strong> {p.description}</p>
              <p><strong>PI:</strong> {p.pi}</p>
              <p><strong>Organization:</strong> {p.organization}</p>
              <p><strong>Department:</strong> {p.department}</p>
              <p><strong>eLab ID:</strong> {p.project_eLab_id}</p>
              <p><strong>MedInsight ID:</strong> {p.medinsight_project_id}</p>
            </div>
          ))}
        </div>
      )}

      {/* List Projects */}
      {activeTab === 'list' && (
        <div className="project-list">
          {projects.map(p => (
            <div key={p.id} className="project-item">
              <span>{p.name}</span>
            </div>
          ))}
        </div>
      )}

      {/* Update/Delete Projects */}
      {activeTab === 'update' && (
        <div className="project-list">
          {projects.map(p => (
            <div key={p.id} className="project-item">
              <span>{p.name}</span>
              <div className="project-actions">
                <button onClick={() => updateProject(p)}><Edit2 size={14}/> Update</button>
                <button onClick={() => deleteProject(p.id)}><Trash2 size={14}/> Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectManagement;