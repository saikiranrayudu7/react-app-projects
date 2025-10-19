// Navbar.jsx
import React, { useState } from 'react';
import { AppBar, Box, Button, Snackbar, Toolbar, Typography } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { removeToken, removeRole, removeFirstName, removeLastName, removeEmail, removePhone, removeDob } from '../../../services/AuthenticationApi';
import './Navbar.css';
import { removeDistrict, removeSamithi, removeState, removeTown } from '../../../services/AdminAuthenticationApi';

function Navbar() {
  console.log('Navbar')
  const location = useLocation();
  const navigate = useNavigate();

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const dashboard = () => {
    navigate('/dashboard');
  };

  const logout = () => {
    const userRole = localStorage.getItem('userRole');

    if (userRole) {
      setSnackbarMessage(`${userRole.charAt(0).toUpperCase() + userRole.slice(1)} successfully logged out.`);
      const logoutUrl = userRole === 'admin' ? '/adminlogin' : '/login';
      navigate(logoutUrl);
    } else {
      console.error("User role not found in localStorage");
    }

    removeToken();
    removeEmail();
    removePhone();
    removeRole();
    removeFirstName();
    removeLastName();
    removeDob();
    removeState();
    removeDistrict();
    removeTown();
    removeSamithi();

    setSnackbarMessage('User logged out successfully.');
    setOpenSnackbar(true);
  };

  const closeSnackbar = () => {
    setOpenSnackbar(false);
  };

  const renderDashboardButton = () => {
    if (location.pathname !== '/login' && location.pathname !== '/register') {
      return (
        <Button type="button" className="mx-1" onClick={dashboard}>
          Dashboard
        </Button>
      );
    }
    return null;
  };

  const renderLogoutButton = () => {
    if (location.pathname !== '/login' && location.pathname !== '/register') {
      return (
        <Button type="button" className="mx-1" onClick={logout}>
          Logout
        </Button>
      );
    }
    return null;
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" sx={{ background: '#fff', zIndex: 1000 }}>
        <Toolbar className="Toolbar">
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, color: '#000' }}>
            SSS Blood Bank App...
          </Typography>

          <div className="nav-buttons">
            {renderDashboardButton()}
            {renderLogoutButton()}
          </div>
        </Toolbar>
      </AppBar>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={closeSnackbar}
        message={snackbarMessage}
      />
    </Box>
  );
}

export default React.memo(Navbar);
