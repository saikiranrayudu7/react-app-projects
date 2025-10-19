import React from 'react'
import { Box, Button, Typography } from '@mui/material';
import { Link, Outlet } from 'react-router-dom';

function AdminDashboard() {

  const first = localStorage.getItem('first');
  const last = localStorage.getItem('last');

  return (
    <div>
      <Box className="panelStyle">
        <Typography variant="h4" className="titleStyle">
          <center>Admin Dashboard</center>
        </Typography>
        <Typography variant="h6">
          <center>Welcome {first} {last}</center>
        </Typography>

        <Link to="adminDonateBlood">
          <Button variant="contained" color="primary">
            Donate Blood Requests
          </Button>
        </Link>

        <Link to="adminDonateBloodInProgress">
          <Button variant="contained" color="primary">
            Admin Donate Blood In Progress
          </Button>
        </Link>

        <Link to="adminDonateBloodHistory">
          <Button variant="contained" color="primary">
            Admin Donate Blood History
          </Button>
        </Link>

        <Link to="adminRequestBlood">
          <Button variant="contained" color="primary">
            Admin Request Blood
          </Button>
        </Link>

        <Link to="adminRequestBloodHistory">
          <Button variant="contained" color="primary">
            Admin Request Blood History
          </Button>
        </Link>

        <Outlet />
      </Box>
    </div>
  )
}

export default AdminDashboard