import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import ProjectList from './components/ProjectList';
import ProjectDetail from './components/ProjectDetail';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />

                    <Route path="/" element={<ProtectedRoute><NavbarLayout /></ProtectedRoute>}>
                        <Route index element={<Navigate to="/dashboard" replace />} />

                        <Route path="dashboard" element={<DashboardRedirect />} />

                        <Route
                            path="admin"
                            element={
                                <ProtectedRoute requiredRole="ADMIN">
                                    <AdminDashboard />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="manager"
                            element={
                                <ProtectedRoute requiredRole="MANAGER">
                                    <ManagerDashboard />
                                </ProtectedRoute>
                            }
                        />

                        <Route path="projects" element={<ProjectList />} />
                        <Route path="projects/:id" element={<ProjectDetail />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

// Layout component with Navbar
function NavbarLayout() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="dashboard" element={<DashboardRedirect />} />
                <Route path="admin" element={<AdminDashboard />} />
                <Route path="manager" element={<ManagerDashboard />} />
                <Route path="projects" element={<ProjectList />} />
                <Route path="projects/:id" element={<ProjectDetail />} />
            </Routes>
        </>
    );
}

// Component to redirect to role-specific dashboard
function DashboardRedirect() {
    const { user } = useAuth();

    if (user?.role === 'ADMIN') {
        return <Navigate to="/admin" replace />;
    } else if (user?.role === 'MANAGER') {
        return <Navigate to="/manager" replace />;
    }

    return <Navigate to="/login" replace />;
}

// Import useAuth for DashboardRedirect
import { useAuth } from './context/AuthContext';

export default App;
