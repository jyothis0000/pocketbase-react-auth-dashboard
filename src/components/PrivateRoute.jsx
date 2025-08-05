import { Navigate, useLocation } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const location = useLocation();

  const isAuthenticated = () => {
    const authData = localStorage.getItem('pocketbase_auth');
    if (authData) {
      try {
        const parsed = JSON.parse(authData);
        return parsed && parsed.token && parsed.model;
      } catch (e) {
        localStorage.removeItem('pocketbase_auth');
        return false;
      }
    }
    return false;
  };

  if (!isAuthenticated()) {

    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute; 