import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children, requiredRole }) {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p style={{ color: 'var(--text-muted)' }}>Loading...</p>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && user.role !== requiredRole) {
        return (
            <div className="container">
                <div className="alert alert-error">
                    <strong>Access Denied</strong>
                    <p>You don't have permission to access this page. Your role: {user.role}</p>
                </div>
            </div>
        );
    }

    return children;
}

export default ProtectedRoute;
