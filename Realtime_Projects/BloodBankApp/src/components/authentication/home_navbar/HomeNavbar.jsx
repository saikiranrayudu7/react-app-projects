// HomeNavbar.jsx
import React from 'react';
import { AppBar, Box, Button, Snackbar, Toolbar, Typography } from '@mui/material';
import { Outlet, useNavigate } from 'react-router-dom';
import './HomeNavbar.css'

function HomeNavbar() {
  const navigate = useNavigate();

  const login = () => {
    navigate('/login');
  };

  const adminLogin = () => {
    navigate('/adminlogin');
  };

  const homeContent = () => {
    navigate('/homecontent');
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" sx={{ background: '#fff', zIndex: 1000 }}>
        <Toolbar className="Toolbar">
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, color: '#000' }}>
            SSS Blood Bank App...
          </Typography>

          <div className="nav-buttons">
            <Button type="button" className="mx-1" onClick={homeContent}>
              Home
            </Button>
            <Button type="button" className="mx-1" onClick={login}>
              Login
            </Button>
            <Button type="button" className="mx-1" onClick={adminLogin}>
              Admin Login
            </Button>
          </div>
        </Toolbar>
      </AppBar>

      {/* Outlet will render the child components based on the route */}
      <Outlet />

      <Snackbar open={false} autoHideDuration={6000} onClose={() => {}} message="Snackbar message" />
    </Box>
  );
}

export default React.memo(HomeNavbar);
