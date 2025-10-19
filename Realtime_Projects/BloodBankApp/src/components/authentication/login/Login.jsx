import React, { useState, useCallback } from 'react';
import { Button, TextField, Snackbar } from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import { login, setToken, setRole, setFirstName, setLastName, setEmail, setPhone, setDob } from '../../../services/AuthenticationApi';
import './Login.css';

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const Login = () => {
  const navigate = useNavigate();
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const handleSubmit = useCallback(
    async (values) => {
      try {
        const response = await login(values);

        if (!response.error) {
          setToken(response.token);
          setRole(response.role);
          setFirstName(response.name.first);
          setLastName(response.name.last);
          setEmail(response.email);
          setPhone(response.phone);
          setDob(response.dob);

          setSnackbarSeverity('success');
          setSnackbarMessage(response.message + ', Redirecting to dashboard...');
          setOpenSnackbar(true);

          setTimeout(() => {
            navigate('/dashboard');
          }, 1000);
        } else {
          console.error('Login failed. Response:', response);
          setSnackbarSeverity('error');
          setSnackbarMessage(response.message || 'Login failed. Please try again.');
          setOpenSnackbar(true);
        }
      } catch (error) {
        console.error('Login failed:', error.message);
        setSnackbarSeverity('error');
        setSnackbarMessage('An unexpected error occurred. Please try again.');
        setOpenSnackbar(true);
      }
    },
    [navigate]
  );

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    onSubmit: handleSubmit,
  });

  const handleChange = useCallback(
    (e) => {
      formik.handleChange(e);
    },
    [formik]
  );

  return (
    <div style={{ marginTop: '100px' }}>
      
      <div className="login-form">
        <h1 className="login-head">Login</h1>
        <form onSubmit={formik.handleSubmit} className="form">
          <div>
            <TextField
              className="TextField"
              type="text"
              name="email"
              label="Email"
              placeholder="Enter Email"
              required
              autoComplete="current-password"
              onChange={handleChange}
              value={formik.values.email}
              onBlur={formik.handleBlur}
            />
          </div>
          <br />
          <div>
            <TextField
              className="TextField"
              type="password"
              name="password"
              label="Password"
              placeholder="Enter Password"
              required
              autoComplete="current-password"
              onChange={handleChange}
              value={formik.values.password}
              onBlur={formik.handleBlur}
            />
          </div>
          <br />
          <div className="login-btn">
            <Button type="submit">Login</Button>
          </div>
        </form>
        <div>
          <p>
            Forget Password
            <Link to="/forgetpassword">
              <Button>Reset Password</Button>
            </Link>
          </p>
        </div>
        <div>
          <p>
            If not a user, Register here!
            <Link to="/register">
              <Button>Register</Button>
            </Link>
          </p>
        </div>
      </div>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity={snackbarSeverity}
          sx={{ width: '100%', bottom: 0, left: '50%', transform: 'translateX(-50%)' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Login;
