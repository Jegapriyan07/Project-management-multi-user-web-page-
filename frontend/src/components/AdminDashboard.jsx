import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

function AdminDashboard() {
    const { api } = useAuth();
    const [stats, setStats] = useState({ organizations: 0, projects: 0, users: 0, assets: 0 });
    const [organizations, setOrganizations] = useState([]);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showOrgForm, setShowOrgForm] = useState(false);
    const [showProjectForm, setShowProjectForm] = useState(false);
    const [showUserForm, setShowUserForm] = useState(false);

    // Form states
    const [orgForm, setOrgForm] = useState({ name: '', sector: '', location: '' });
    const [projectForm, setProjectForm] = useState({
        organizationId: '',
        projectName: '',
        projectType: '',
        status: 'Planning',
        startDate: '',
        endDate: '',
        description: ''
    });
    const [userForm, setUserForm] = useState({
        name: '',
        email: '',
        password: '',
        role: 'MANAGER',
        organizationId: '',
        assignedProjects: []
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [orgsRes, projectsRes, usersRes, assetsRes] = await Promise.all([
                api.get('/organizations'),
                api.get('/projects'),
                api.get('/users'),
                api.get('/assets')
            ]);

            setOrganizations(orgsRes.data);
            setProjects(projectsRes.data);
            setStats({
                organizations: orgsRes.data.length,
                projects: projectsRes.data.length,
                users: usersRes.data.length,
                assets: assetsRes.data.length
            });
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }
    };

    const handleCreateOrg = async (e) => {
        e.preventDefault();
        try {
            await api.post('/organizations', orgForm);
            setOrgForm({ name: '', sector: '', location: '' });
            setShowOrgForm(false);
            fetchData();
        } catch (error) {
            alert('Error creating organization');
        }
    };

    const handleCreateProject = async (e) => {
        e.preventDefault();
        try {
            await api.post('/projects', projectForm);
            setProjectForm({
                organizationId: '',
                projectName: '',
                projectType: '',
                status: 'Planning',
                startDate: '',
                endDate: '',
                description: ''
            });
            setShowProjectForm(false);
            fetchData();
        } catch (error) {
            alert('Error creating project');
        }
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        try {
            await api.post('/users', userForm);
            setUserForm({
                name: '',
                email: '',
                password: '',
                role: 'MANAGER',
                organizationId: '',
                assignedProjects: []
            });
            setShowUserForm(false);
            fetchData();
        } catch (error) {
            alert('Error creating user');
        }
    };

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
                <h1 className="section-title">Admin Dashboard</h1>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-label">Organizations</div>
                    <div className="stat-value">{stats.organizations}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Projects</div>
                    <div className="stat-value">{stats.projects}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Users</div>
                    <div className="stat-value">{stats.users}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Assets</div>
                    <div className="stat-value">{stats.assets}</div>
                </div>
            </div>

            {/* Management Sections */}
            <div style={{ display: 'grid', gap: '2rem', marginTop: '2rem' }}>

                {/* Organization Management */}
                <div className="card">
                    <div className="card-header">
                        <h3 className="card-title">🏢 Organization Management</h3>
                        <button
                            className="btn btn-primary"
                            onClick={() => setShowOrgForm(!showOrgForm)}
                        >
                            {showOrgForm ? 'Cancel' : '+ New Organization'}
                        </button>
                    </div>

                    {showOrgForm && (
                        <form onSubmit={handleCreateOrg} style={{ marginBottom: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                                <div className="form-group">
                                    <label className="form-label">Name</label>
                                    <input
                                        className="form-input"
                                        value={orgForm.name}
                                        onChange={(e) => setOrgForm({ ...orgForm, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Sector</label>
                                    <input
                                        className="form-input"
                                        value={orgForm.sector}
                                        onChange={(e) => setOrgForm({ ...orgForm, sector: e.target.value })}
                                        placeholder="e.g., Manufacturing"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Location</label>
                                    <input
                                        className="form-input"
                                        value={orgForm.location}
                                        onChange={(e) => setOrgForm({ ...orgForm, location: e.target.value })}
                                        placeholder="e.g., New York, USA"
                                        required
                                    />
                                </div>
                            </div>
                            <button type="submit" className="btn btn-success">Create Organization</button>
                        </form>
                    )}

                    <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
                        {organizations.map(org => (
                            <div key={org._id} style={{ padding: '1rem', background: 'rgba(74, 144, 226, 0.05)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                                <strong>{org.name}</strong> - {org.sector} ({org.location})
                            </div>
                        ))}
                    </div>
                </div>

                {/* Project Management */}
                <div className="card">
                    <div className="card-header">
                        <h3 className="card-title">📋 Project Management</h3>
                        <button
                            className="btn btn-primary"
                            onClick={() => setShowProjectForm(!showProjectForm)}
                        >
                            {showProjectForm ? 'Cancel' : '+ New Project'}
                        </button>
                    </div>

                    {showProjectForm && (
                        <form onSubmit={handleCreateProject} style={{ marginBottom: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                                <div className="form-group">
                                    <label className="form-label">Organization</label>
                                    <select
                                        className="form-select"
                                        value={projectForm.organizationId}
                                        onChange={(e) => setProjectForm({ ...projectForm, organizationId: e.target.value })}
                                        required
                                    >
                                        <option value="">Select organization</option>
                                        {organizations.map(org => (
                                            <option key={org._id} value={org._id}>{org.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Project Name</label>
                                    <input
                                        className="form-input"
                                        value={projectForm.projectName}
                                        onChange={(e) => setProjectForm({ ...projectForm, projectName: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Type</label>
                                    <input
                                        className="form-input"
                                        value={projectForm.projectType}
                                        onChange={(e) => setProjectForm({ ...projectForm, projectType: e.target.value })}
                                        placeholder="e.g., Infrastructure"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Status</label>
                                    <select
                                        className="form-select"
                                        value={projectForm.status}
                                        onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value })}
                                    >
                                        <option value="Planning">Planning</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Completed">Completed</option>
                                        <option value="On Hold">On Hold</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Start Date</label>
                                    <input
                                        type="date"
                                        className="form-input"
                                        value={projectForm.startDate}
                                        onChange={(e) => setProjectForm({ ...projectForm, startDate: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">End Date</label>
                                    <input
                                        type="date"
                                        className="form-input"
                                        value={projectForm.endDate}
                                        onChange={(e) => setProjectForm({ ...projectForm, endDate: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-textarea"
                                    value={projectForm.description}
                                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                                    rows="3"
                                />
                            </div>
                            <button type="submit" className="btn btn-success">Create Project</button>
                        </form>
                    )}

                    <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
                        {projects.length} projects created. View all in the Projects tab.
                    </p>
                </div>

                {/* User Management */}
                <div className="card">
                    <div className="card-header">
                        <h3 className="card-title">👥 User Management</h3>
                        <button
                            className="btn btn-primary"
                            onClick={() => setShowUserForm(!showUserForm)}
                        >
                            {showUserForm ? 'Cancel' : '+ New User'}
                        </button>
                    </div>

                    {showUserForm && (
                        <form onSubmit={handleCreateUser} style={{ marginBottom: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                                <div className="form-group">
                                    <label className="form-label">Name</label>
                                    <input
                                        className="form-input"
                                        value={userForm.name}
                                        onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-input"
                                        value={userForm.email}
                                        onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        className="form-input"
                                        value={userForm.password}
                                        onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Role</label>
                                    <select
                                        className="form-select"
                                        value={userForm.role}
                                        onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                                    >
                                        <option value="MANAGER">Manager</option>
                                        <option value="ADMIN">Admin</option>
                                    </select>
                                </div>
                            </div>
                            <button type="submit" className="btn btn-success">Create User</button>
                        </form>
                    )}

                    <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
                        {stats.users} users in the system.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
