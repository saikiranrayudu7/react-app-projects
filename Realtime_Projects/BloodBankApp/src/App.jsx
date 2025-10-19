import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Login from './components/authentication/login/Login';
import Register from './components/authentication/register/Register';
import Dashboard from './components/dashboard/Dashboard';
import ForgetPassword from './components/authentication/login/ForgetPassword/ForgetPassword';
import UpdatePassword from './components/authentication/login/ForgetPassword/UpdatePassword';
import VerifyOtp from './components/authentication/login/ForgetPassword/VerifyOtp';
import PrivateRoute from './routeguard/PrivateRoute';
import DonateBlood from './components/dashboard/customer/customer_tickets/donate_blood/DonateBlood';
import DonateBloodInProgress from './components/dashboard/customer/customer_tickets/donate_blood_inprogress/DonateBloodInProgress';
import DonateBloodHistory from './components/dashboard/customer/customer_tickets/donate_blood_history/DonateBloodHistory';
import RequestBlood from './components/dashboard/customer/customer_tickets/request_blood/RequestBlood';
import RequestBloodHistory from './components/dashboard/customer/customer_tickets/request_blood_history/RequestBloodHistory';
import CustomerHome from './components/dashboard/customer/customer_tickets/customer_home/CustomerHome';
import AdminHome from './components/dashboard/admin/admin_tickets/admin_home/AdminHome';
import AdminDonateBloodRequest from './components/dashboard/admin/admin_tickets/admin_donate_blood_request/AdminDonateBloodRequest';
import AdminDonateBloodInProgress from './components/dashboard/admin/admin_tickets/admin_donate_blood_inprogress/AdminDonateBloodInProgress';
import AdminDonateBloodHistory from './components/dashboard/admin/admin_tickets/admin_donate_blood_history/AdminDonateBloodHistory';
import AdminRequestBlood from './components/dashboard/admin/admin_tickets/admin_request_blood/AdminRequestBlood';
import AdminRequestBloodHistory from './components/dashboard/admin/admin_tickets/admin_request_blood_history/AdminRequestBloodHistory';
import AdminLogin from './components/authentication/admin_login/AdminLogin';
import HomeNavbar from './components/authentication/home_navbar/HomeNavbar';
import HomeContent from './components/authentication/home_content/HomeContent';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Main layout with navbar */}
          <Route path="/" element={<HomeNavbar />}>
            <Route path="/homecontent" element={<HomeContent />} />
            <Route path="/login" element={<Login />} />
            <Route path="/adminlogin" element={<AdminLogin />} />
            <Route path="/forgetpassword" element={<ForgetPassword />} />
            <Route path="/verifyotp" element={<VerifyOtp />} />
            <Route path="/updatepassword" element={<UpdatePassword />} />
            <Route path="/register" element={<Register />} />
          </Route>
          
          <Route path="/dashboard" element={<PrivateRoute> <Dashboard /> </PrivateRoute>}>
            <Route path="customerHome" element={<CustomerHome />} />
            <Route path="donateBlood" element={<DonateBlood />} />
            <Route path="donateBloodInProgress" element={<DonateBloodInProgress />} />
            <Route path="donateBloodHistory" element={<DonateBloodHistory />} />
            <Route path="requestBlood" element={<RequestBlood />} />
            <Route path="requestBloodHistory" element={<RequestBloodHistory />} />

            <Route path="adminHome" element={<AdminHome />} />
            <Route path="adminDonateBlood" element={<AdminDonateBloodRequest />} />
            <Route path="adminDonateBloodInProgress" element={<AdminDonateBloodInProgress />} />
            <Route path="adminDonateBloodHistory" element={<AdminDonateBloodHistory />} />
            <Route path="adminRequestBlood" element={<AdminRequestBlood />} />
            <Route path="adminRequestBloodHistory" element={<AdminRequestBloodHistory />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
