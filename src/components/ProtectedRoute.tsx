import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { type RootState } from '../redux/store';

interface ProtectedRouteProps {
    allowedRole: string;
}

const ProtectedRoute = ({ allowedRole }: ProtectedRouteProps) => {
    const role = useSelector((state: RootState) => state.auth.role);

    if (!role) {
        return <Navigate to="/login" replace />;
    }

    if (role !== allowedRole) {
        return <Navigate to={role === 'admin' ? '/users' : '/main-page'} replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
