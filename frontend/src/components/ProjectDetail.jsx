import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProjectDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { api, user } = useAuth();
    const [project, setProject] = useState(null);
    const [assets, setAssets] = useState([]);
    const [progressUpdates, setProgressUpdates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showProgressForm, setShowProgressForm] = useState(false);
    const [progressForm, setProgressForm] = useState({
        progressPercentage: '',
        remarks: ''
    });

    useEffect(() => {
        fetchProjectData();
    }, [id]);

    const fetchProjectData = async () => {
        try {
            const [projectRes, assetsRes, progressRes] = await Promise.all([
                api.get(`/projects/${id}`),
                api.get(`/assets?projectId=${id}`),
                api.get(`/progress/${id}`)
            ]);

            setProject(projectRes.data);
            setAssets(assetsRes.data);
            setProgressUpdates(progressRes.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching project data:', error);
            setLoading(false);
        }
    };

    const handleProgressSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/progress', {
                projectId: id,
                ...progressForm
            });
            setProgressForm({ progressPercentage: '', remarks: '' });
            setShowProgressForm(false);
            fetchProjectData();
        } catch (error) {
            alert('Error adding progress update');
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

    const getConditionBadge = (condition) => {
        const conditionMap = {
            'Excellent': 'badge-excellent',
            'Good': 'badge-good',
            'Fair': 'badge-fair',
            'Poor': 'badge-poor',
            'Critical': 'badge-critical'
        };
        return `badge ${conditionMap[condition] || 'badge-good'}`;
    };

    const getLatestProgress = () => {
        if (progressUpdates.length === 0) return 0;
        return progressUpdates[0].progressPercentage;
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p style={{ color: 'var(--text-muted)' }}>Loading project details...</p>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="container">
                <div className="alert alert-error">
                    Project not found or you don't have access to this project.
                </div>
                <button onClick={() => navigate('/projects')} className="btn btn-primary">
                    ← Back to Projects
                </button>
            </div>
        );
    }

    const latestProgress = getLatestProgress();

    return (
        <div className="container fade-in">
            <button
                onClick={() => navigate('/projects')}
                className="btn btn-primary"
                style={{ marginBottom: '1.5rem' }}
            >
                ← Back to Projects
            </button>

            {/* Project Header */}
            <div className="card">
                <div className="card-header">
                    <div>
                        <h1 className="card-title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                            {project.projectName}
                        </h1>
                        <p style={{ color: 'var(--text-muted)' }}>{project.projectType}</p>
                    </div>
                    <span className={getStatusBadge(project.status)} style={{ fontSize: '0.9rem' }}>
                        {project.status}
                    </span>
                </div>

                <div className="card-body">
                    {project.description && (
                        <p style={{ marginBottom: '1.5rem', lineHeight: '1.6' }}>
                            {project.description}
                        </p>
                    )}

                    {project.organizationId && (
                        <div style={{
                            background: 'rgba(74, 144, 226, 0.1)',
                            padding: '1rem',
                            borderRadius: '10px',
                            marginBottom: '1.5rem'
                        }}>
                            <strong>🏢 Organization:</strong> {project.organizationId.name}<br />
                            <strong>🏭 Sector:</strong> {project.organizationId.sector}<br />
                            <strong>📍 Location:</strong> {project.organizationId.location}
                        </div>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        <div>
                            <strong style={{ color: 'var(--text-muted)' }}>Start Date</strong>
                            <div>{new Date(project.startDate).toLocaleDateString()}</div>
                        </div>
                        {project.endDate && (
                            <div>
                                <strong style={{ color: 'var(--text-muted)' }}>End Date</strong>
                                <div>{new Date(project.endDate).toLocaleDateString()}</div>
                            </div>
                        )}
                        <div>
                            <strong style={{ color: 'var(--text-muted)' }}>Current Progress</strong>
                            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--secondary)' }}>
                                {latestProgress}%
                            </div>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div style={{ marginTop: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Overall Progress</span>
                            <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>{latestProgress}%</span>
                        </div>
                        <div className="progress-bar">
                            <div
                                className="progress-fill"
                                style={{ width: `${latestProgress}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Assets Section */}
            <div className="card" style={{ marginTop: '2rem' }}>
                <div className="card-header">
                    <h3 className="card-title">🔧 Project Assets</h3>
                </div>

                {assets.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">🔧</div>
                        <div className="empty-state-title">No Assets</div>
                        <p>No assets have been added to this project yet.</p>
                    </div>
                ) : (
                    <div className="table-container">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Asset Name</th>
                                    <th>Type</th>
                                    <th>Condition</th>
                                    <th>Last Inspected</th>
                                </tr>
                            </thead>
                            <tbody>
                                {assets.map(asset => (
                                    <tr key={asset._id}>
                                        <td style={{ fontWeight: '600' }}>{asset.assetName}</td>
                                        <td>{asset.assetType}</td>
                                        <td>
                                            <span className={getConditionBadge(asset.condition)}>
                                                {asset.condition}
                                            </span>
                                        </td>
                                        <td>{new Date(asset.lastInspected).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Progress Updates Section */}
            <div className="card" style={{ marginTop: '2rem' }}>
                <div className="card-header">
                    <h3 className="card-title">📊 Progress History</h3>
                    <button
                        className="btn btn-primary"
                        onClick={() => setShowProgressForm(!showProgressForm)}
                    >
                        {showProgressForm ? 'Cancel' : '+ Add Update'}
                    </button>
                </div>

                {showProgressForm && (
                    <form onSubmit={handleProgressSubmit} style={{
                        padding: '1.5rem',
                        background: 'rgba(74, 144, 226, 0.05)',
                        borderRadius: '10px',
                        marginBottom: '1.5rem'
                    }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                            <div className="form-group">
                                <label className="form-label">Progress Percentage</label>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    className="form-input"
                                    value={progressForm.progressPercentage}
                                    onChange={(e) => setProgressForm({ ...progressForm, progressPercentage: e.target.value })}
                                    placeholder="0-100"
                                    required
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Remarks</label>
                            <textarea
                                className="form-textarea"
                                value={progressForm.remarks}
                                onChange={(e) => setProgressForm({ ...progressForm, remarks: e.target.value })}
                                placeholder="Describe the progress made..."
                                rows="3"
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-success">Submit Update</button>
                    </form>
                )}

                {progressUpdates.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">📊</div>
                        <div className="empty-state-title">No Progress Updates</div>
                        <p>No progress updates have been recorded for this project yet.</p>
                    </div>
                ) : (
                    <div className="timeline">
                        {progressUpdates.map(update => (
                            <div key={update._id} className="timeline-item">
                                <div className="timeline-date">
                                    {new Date(update.createdAt).toLocaleDateString()} at {new Date(update.createdAt).toLocaleTimeString()}
                                </div>
                                <div className="timeline-content">
                                    {update.updatedBy && (
                                        <div className="timeline-user">
                                            👤 {update.updatedBy.name}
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
                )}
            </div>
        </div>
    );
}

export default ProjectDetail;
