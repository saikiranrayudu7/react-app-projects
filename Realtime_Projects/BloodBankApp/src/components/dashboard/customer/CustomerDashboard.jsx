import React from 'react'
import { Box, Button, Typography } from '@mui/material';
import { Link, Outlet } from 'react-router-dom';

function CustomerDashboard() {

  const first = localStorage.getItem('first');
  const last = localStorage.getItem('last');

  return (
    <div>
      <Box className="panelStyle">
        <Typography variant="h4" className="titleStyle">
          <center>Customer Dashboard</center>
        </Typography>
        <Typography variant="h6">
          <center>Welcome {first} {last}</center>
        </Typography>

        <Link to="donateBlood">
          <Button variant="contained" color="primary">
            Donate Blood
          </Button>
        </Link>

        <Link to="donateBloodInProgress">
          <Button variant="contained" color="primary">
            Donate Blood In Progress
          </Button>
        </Link>

        <Link to="donateBloodHistory">
          <Button variant="contained" color="primary">
            Donate Blood History
          </Button>
        </Link>

        <Link to="requestBlood">
          <Button variant="contained" color="primary">
            Request Blood
          </Button>
        </Link>

        <Link to="requestBloodHistory">
          <Button variant="contained" color="primary">
            Request Blood History
          </Button>
        </Link>

        <Outlet />
      </Box>
    </div>
  )
}

export default CustomerDashboard