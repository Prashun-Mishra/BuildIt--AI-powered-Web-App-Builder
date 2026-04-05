import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCommunityProjects } from '../services/projectService.js';
import { ToastContext } from '../context/ToastContext.jsx';
import '../styles/dashboard.css'; 

function CommunityPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { showToast } = useContext(ToastContext);

  useEffect(() => {
    const fetchCommunity = async () => {
      try {
        const data = await getCommunityProjects();
        setProjects(data);
      } catch (err) {
        showToast('Failed to load community projects. Ensure backend is running!', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchCommunity();
  }, [showToast]);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Community 🌍</h1>
          <p className="dashboard-subtitle">Discover amazing web apps built by other creators.</p>
        </div>
      </header>

      {loading ? (
        <div className="loading-state">
          <div className="spinner" />
          <p>Loading community creations...</p>
        </div>
      ) : projects.length === 0 ? (
        <div className="dashboard-empty">
          <p className="dashboard-empty-icon">🌍</p>
          <h2 className="dashboard-empty-title">It's quiet here...</h2>
          <p className="dashboard-empty-subtitle">No one has published a project yet. Be the first to build something amazing!</p>
        </div>
      ) : (
        <div className="dashboard-grid">
          {projects.map((project) => (
            <div key={project._id} className="project-card">
              <div className="project-card-preview">
                {project.generatedCode ? (
                  <iframe title="preview" srcDoc={project.generatedCode} className="project-card-iframe" scrolling="no" sandbox="allow-scripts" />
                ) : (
                  <div className="project-card-empty-preview">No preview available</div>
                )}
              </div>
              <div className="project-card-info">
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-date">
                  By <strong style={{color: '#818cf8'}}>{project.authorName || 'Anonymous'}</strong> • {new Date(project.updatedAt).toLocaleDateString()}
                </p>
              </div>
              <div className="project-card-actions">
                <button 
                  className="project-card-open" 
                  style={{ width: '100%', borderLeft: 'none' }} 
                  onClick={() => navigate(`/builder/${project._id}`)}
                >
                  👁 View / Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CommunityPage;
