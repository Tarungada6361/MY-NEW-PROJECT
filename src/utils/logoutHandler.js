/**
 * Logout Utility Function
 * Clears user session data and redirects to login
 */
export const handleLogout = (navigate) => {
  // Clear authentication data from localStorage
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  
  // Clear any other session data if needed
  localStorage.removeItem('selectedPath');
  
  // Redirect to login page
  navigate('/', { replace: true });
};

export default handleLogout;
