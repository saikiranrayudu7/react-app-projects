import React, { useEffect, useState } from 'react'
import CustomerDashboard from './customer/CustomerDashboard';
import AdminDashboard from './admin/AdminDashboard';
import Navbar from './navbar/Navbar';

const Dashboard = () => {
  console.log('Rendering Dashboard');

  const userRole = localStorage.getItem('userRole')
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log('Running useEffect');
    setIsLoading(false);
  }, []);

  return (
    <div>
      <Navbar />
      <br />
      <br /><br />
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <>
          {userRole === 'customer' && <CustomerDashboard />}
          {userRole === 'admin' && <AdminDashboard />}
          {userRole !== 'customer' && userRole !== 'admin' && <p>Unknown role or role not set.</p>}
        </>
      )}
    </div>
  );
};

export default React.memo(Dashboard);

