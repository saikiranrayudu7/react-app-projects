import React, { useState } from 'react';
import { useFormik } from 'formik';
import { Button, TextField, CircularProgress, Snackbar } from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import { initiatePasswordReset } from '../../../../services/PasswordResetApi';
import { Link, useNavigate } from 'react-router-dom';

const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const ForgetPassword = () => {
    const [loading, setLoading] = useState(false);
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState('success');
    const [snackbarMessage, setSnackbarMessage] = useState('');

    const navigate = useNavigate();

    const closeSnackbar = () => {
        setOpenSnackbar(false);
    };

    const forgetPasswordForm = useFormik({
        initialValues: {
            email: '',
        },
        onSubmit: async (values) => {
            console.log(values);
            try {
                setLoading(true);
                await initiatePasswordReset(values.email);
                setSnackbarSeverity('success');
                setSnackbarMessage('Password reset instructions sent to your email.');
                setOpenSnackbar(true);
                navigate('/verifyotp');
            } catch (error) {
                console.error('Forget Password error:', error);
                setSnackbarSeverity('error');
                setSnackbarMessage('An unexpected error occurred. Please try again.');
                setOpenSnackbar(true);
            } finally {
                setLoading(false);
            }
        },
    });

    return (
        <div style={{ marginTop: '100px' }}>
            <div className='forget-password-form'>
                <h1 className='forget-password-head'>Forget Password</h1>
                <form onSubmit={forgetPasswordForm.handleSubmit} className='form'>
                    <div>
                        <TextField
                            className='TextField'
                            type='email'
                            name='email'
                            label='Email'
                            placeholder='Enter Email'
                            required
                            onChange={forgetPasswordForm.handleChange}
                            value={forgetPasswordForm.values.email}
                            onBlur={forgetPasswordForm.handleBlur}
                        />
                    </div>
                    <br />
                    <div className='forget-password-btn'>
                        <Button type='submit' disabled={loading}>
                            {loading ? <CircularProgress size={24} color="primary" /> : 'Submit'}
                        </Button>
                    </div>
                </form>
            </div>
            <div>
                <p>If don't want to reset, click here to 
                <Link to="/login">
                    <Button>
                        Login
                    </Button>
                </Link>
                </p>
            </div>

            <Snackbar
                open={openSnackbar}
                autoHideDuration={6000}
                onClose={closeSnackbar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert onClose={closeSnackbar} severity={snackbarSeverity} sx={{ width: '100%', bottom: 0, left: '50%', transform: 'translateX(-50%)' }}>
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </div>
    );
};

export default ForgetPassword;
