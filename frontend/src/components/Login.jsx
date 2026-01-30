import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const user = await login(email, password);
            // Redirect based on role
            if (user.role === 'ADMIN') {
                navigate('/admin');
            } else {
                navigate('/manager');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const quickLogin = (role) => {
        if (role === 'admin') {
            setEmail('admin@example.com');
            setPassword('admin123');
        } else {
            setEmail('manager@example.com');
            setPassword('manager123');
        }
    };

    return (
        <div className="login-container">
            <div className="login-box fade-in">
                <div className="login-header">
                    <h1 className="login-title">SDG-9 Platform</h1>
                    <p className="login-subtitle">Industry, Innovation & Infrastructure</p>
                </div>

                <div className="test-credentials">
                    <strong>🧪 Demo Credentials</strong>
                    <div style={{ marginTop: '0.5rem' }}>
                        <button
                            onClick={() => quickLogin('admin')}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--secondary)',
                                cursor: 'pointer',
                                textDecoration: 'underline',
                                marginRight: '1rem'
                            }}
                        >
                            Admin Login
                        </button>
                        <button
                            onClick={() => quickLogin('manager')}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--secondary)',
                                cursor: 'pointer',
                                textDecoration: 'underline'
                            }}
                        >
                            Manager Login
                        </button>
                    </div>
                </div>

                {error && (
                    <div className="alert alert-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            className="form-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-block"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="loading-spinner"></span>
                                Logging in...
                            </>
                        ) : (
                            'Login'
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;
