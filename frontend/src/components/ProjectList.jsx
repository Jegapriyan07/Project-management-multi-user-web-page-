import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProjectList() {
    const { api } = useAuth();
    const navigate = useNavigate();
    const [projects, setProjects] = useState([]);
    const [filteredProjects, setFilteredProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchProjects();
    }, []);

    useEffect(() => {
        filterProjects();
    }, [projects, statusFilter, searchTerm]);

    const fetchProjects = async () => {
        try {
            const response = await api.get('/projects');
            setProjects(response.data);
            setFilteredProjects(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching projects:', error);
            setLoading(false);
        }
    };

    const filterProjects = () => {
        let filtered = projects;

        if (statusFilter) {
            filtered = filtered.filter(p => p.status === statusFilter);
        }

        if (searchTerm) {
            filtered = filtered.filter(p =>
                p.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.projectType.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredProjects(filtered);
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

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p style={{ color: 'var(--text-muted)' }}>Loading projects...</p>
            </div>
        );
    }

    return (
        <div className="container fade-in">
            <div className="section-header">
                <h1 className="section-title">All Projects</h1>
            </div>

            {/* Filters */}
            <div className="filter-controls">
                <input
                    type="text"
                    className="form-input"
                    placeholder="🔍 Search projects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select
                    className="form-select"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="">All Statuses</option>
                    <option value="Planning">Planning</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="On Hold">On Hold</option>
                </select>
            </div>

            {filteredProjects.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">📂</div>
                    <div className="empty-state-title">No Projects Found</div>
                    <p>
                        {searchTerm || statusFilter
                            ? 'Try adjusting your filters'
                            : 'No projects available yet'}
                    </p>
                </div>
            ) : (
                <>
                    <div style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
                        Showing {filteredProjects.length} of {projects.length} projects
                    </div>

                    <div className="project-grid">
                        {filteredProjects.map(project => (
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

                                {project.description && (
                                    <p style={{
                                        marginTop: '0.75rem',
                                        color: 'var(--text-secondary)',
                                        fontSize: '0.9rem',
                                        lineHeight: '1.5'
                                    }}>
                                        {project.description.length > 100
                                            ? project.description.substring(0, 100) + '...'
                                            : project.description}
                                    </p>
                                )}

                                {project.organizationId && (
                                    <div style={{ marginTop: '0.75rem' }}>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                            🏢 {project.organizationId.name}
                                        </div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                            📍 {project.organizationId.location}
                                        </div>
                                    </div>
                                )}

                                <div className="project-meta">
                                    📅 {new Date(project.startDate).toLocaleDateString()}
                                    {project.endDate && ` - ${new Date(project.endDate).toLocaleDateString()}`}
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export default ProjectList;
