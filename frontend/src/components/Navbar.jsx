import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
    const { user, logout } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                🌍 SDG-9 Platform
            </div>

            <div className="navbar-links">
                <Link
                    to={user?.role === 'ADMIN' ? '/admin' : '/manager'}
                    className={isActive('/admin') || isActive('/manager') ? 'active' : ''}
                >
                    Dashboard
                </Link>
                <Link
                    to="/projects"
                    className={isActive('/projects') ? 'active' : ''}
                >
                    Projects
                </Link>
            </div>

            <div className="navbar-user">
                <div className="user-info">
                    <div className="user-name">{user?.name}</div>
                    <div className="user-role">{user?.role}</div>
                </div>
                <button onClick={logout} className="btn btn-danger">
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
