import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, token } = useContext(AuthContext);

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Niba paji isaba role runaka ariko user ntayo afite cyangwa itarimo
    if (allowedRoles && !allowedRoles.includes(user?.role)) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
};

export default ProtectedRoute;