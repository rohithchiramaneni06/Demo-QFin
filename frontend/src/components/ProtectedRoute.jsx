import { Navigate } from 'react-router-dom';
import authService from '../services/authService';

/**
 * A wrapper component that redirects to the login page if the user is not authenticated
 */
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = authService.isAuthenticated();
  
  if (!isAuthenticated) {
    // Redirect to login page if not authenticated
    return <Navigate to="/" replace />;
  }
  
  // Render the protected component if authenticated
  return children;
};

export default ProtectedRoute;