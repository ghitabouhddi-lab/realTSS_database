import React from 'react';
import { 
  FolderOpen, 
  BookOpen, 
  Users, 
  TrendingUp,
  Award
} from 'lucide-react';
import './Overview.css';

const Overview: React.FC = () => {
  const stats = [
    {
      title: 'Active Projects',
      value: '24',
      icon: FolderOpen,
      color: 'var(--primary-blue)',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Publications',
      value: '156',
      icon: BookOpen,
      color: 'var(--success-green)',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'Collaborators',
      value: '89',
      icon: Users,
      color: 'var(--warning-orange)',
      change: '+15%',
      changeType: 'positive'
    },
    {
      title: 'Research Impact',
      value: '4.2',
      icon: TrendingUp,
      color: 'var(--danger-red)',
      change: '+0.3',
      changeType: 'positive'
    }
  ];

  const recentActivities = [
    {
      type: 'publication',
      title: 'New paper published in Nature',
      author: 'Dr. Sarah Johnson',
      time: '2 hours ago',
      icon: BookOpen
    },
    {
      type: 'project',
      title: 'Machine Learning Research Project started',
      author: 'Dr. Michael Chen',
      time: '1 day ago',
      icon: FolderOpen
    },
    {
      type: 'collaboration',
      title: 'New collaboration with MIT',
      author: 'Dr. Emily Davis',
      time: '3 days ago',
      icon: Users
    },
    {
      type: 'award',
      title: 'Research Excellence Award received',
      author: 'Dr. Robert Wilson',
      time: '1 week ago',
      icon: Award
    }
  ];

  return (
    <div className="overview">
      <div className="overview-inner">
        <div className="overview-header">
          <h1>Research Dashboard</h1>
          <p className="text-muted">Welcome to your academic research platform</p>
        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: stat.color }}>
                  <IconComponent size={24} color="white" />
                </div>
                <div className="stat-content">
                  <h3 className="stat-value">{stat.value}</h3>
                  <p className="stat-title">{stat.title}</p>
                  <span className={`stat-change ${stat.changeType}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="overview-content">
          {/* Recent Activities */}
          <div className="content-section">
            <div className="section-header">
              <h2>Recent Activities</h2>
              <button className="btn btn-outline btn-sm">View All</button>
            </div>
            <div className="card">
              <div className="card-body">
                <div className="activity-list">
                  {recentActivities.map((activity, index) => {
                    const IconComponent = activity.icon;
                    return (
                      <div key={index} className="activity-item">
                        <div className="activity-icon">
                          <IconComponent size={20} />
                        </div>
                        <div className="activity-content">
                          <h4 className="activity-title">{activity.title}</h4>
                          <p className="activity-meta">
                            {activity.author} • {activity.time}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;