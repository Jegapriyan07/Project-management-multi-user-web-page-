import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ManagerDashboard() {
    const { api, user } = useAuth();
    const navigate = useNavigate();
    const [projects, setProjects] = useState([]);
    const [progressUpdates, setProgressUpdates] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const projectsRes = await api.get('/projects');
            setProjects(projectsRes.data);

            // Get recent progress updates from all assigned projects
            if (projectsRes.data.length > 0) {
                const updates = await Promise.all(
                    projectsRes.data.slice(0, 3).map(project =>
                        api.get(`/progress/${project._id}`)
                    )
                );
                const allUpdates = updates.flatMap(res => res.data).slice(0, 5);
                setProgressUpdates(allUpdates);
            }

            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }
    };

    const getStatusBadge = (status) => {
        const statusMap = {
            'Planning': 'badge-planning',
            'In Progress': 'badge-progress',
            'Completed': 'badge-completed',
            'On Hold': 'badge-hold'
        };
        return `badge ${statusMap[status] || 'badge-planning'}`;
    };

    const getStats = () => {
        const total = projects.length;
        const inProgress = projects.filter(p => p.status === 'In Progress').length;
        const completed = projects.filter(p => p.status === 'Completed').length;
        return { total, inProgress, completed };
    };

    const stats = getStats();

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p style={{ color: 'var(--text-muted)' }}>Loading dashboard...</p>
            </div>
        );
    }

    return (
        <div className="container fade-in">
            <div className="section-header">
                <h1 className="section-title">Manager Dashboard</h1>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-label">Assigned Projects</div>
                    <div className="stat-value">{stats.total}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">In Progress</div>
                    <div className="stat-value">{stats.inProgress}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Completed</div>
                    <div className="stat-value">{stats.completed}</div>
                </div>
            </div>

            {/* Assigned Projects */}
            <div className="card" style={{ marginTop: '2rem' }}>
                <div className="card-header">
                    <h3 className="card-title">📋 Your Assigned Projects</h3>
                </div>

                {projects.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">📂</div>
                        <div className="empty-state-title">No Projects Assigned</div>
                        <p>You don't have any assigned projects yet. Contact your admin for project assignments.</p>
                    </div>
                ) : (
                    <div className="project-grid">
                        {projects.map(project => (
                            <div
                                key={project._id}
                                className="project-card"
                                onClick={() => navigate(`/projects/${project._id}`)}
                            >
                                <div className="project-header">
                                    <div>
                                        <div className="project-name">{project.projectName}</div>
                                        <div className="project-type">{project.projectType}</div>
                                    </div>
                                    <span className={getStatusBadge(project.status)}>
                                        {project.status}
                                    </span>
                                </div>

                                {project.organizationId && (
                                    <div style={{ marginTop: '0.75rem' }}>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                            🏢 {project.organizationId.name}
                                        </div>
                                    </div>
                                )}

                                <div className="project-meta">
                                    📅 Started: {new Date(project.startDate).toLocaleDateString()}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Recent Progress Updates */}
            {progressUpdates.length > 0 && (
                <div className="card" style={{ marginTop: '2rem' }}>
                    <div className="card-header">
                        <h3 className="card-title">📊 Recent Progress Updates</h3>
                    </div>

                    <div className="timeline">
                        {progressUpdates.map(update => (
                            <div key={update._id} className="timeline-item">
                                <div className="timeline-date">
                                    {new Date(update.createdAt).toLocaleDateString()}
                                </div>
                                <div className="timeline-content">
                                    {update.updatedBy && (
                                        <div className="timeline-user">
                                            {update.updatedBy.name}
                                        </div>
                                    )}
                                    <div className="timeline-progress">
                                        {update.progressPercentage}% Complete
                                    </div>
                                    <div className="timeline-remarks">
                                        {update.remarks}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default ManagerDashboard;
