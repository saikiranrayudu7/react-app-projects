import React, { useState } from 'react';
import { useFormik } from 'formik';
import { Button, TextField, CircularProgress, Snackbar } from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import { verifyResetToken } from '../../../../services/PasswordResetApi';
import { useNavigate } from 'react-router-dom';

const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const VerifyOtp = () => {
    const [loading, setLoading] = useState(false);
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState('success');
    const [snackbarMessage, setSnackbarMessage] = useState('');

    const navigate = useNavigate();

    const closeSnackbar = () => {
        setOpenSnackbar(false);
    };

    const verifyOtpForm = useFormik({
        initialValues: {
            otp: '',
        },
        onSubmit: async (values) => {
            try {
                setLoading(true);
                await verifyResetToken(values.otp);
                setSnackbarSeverity('success');
                setSnackbarMessage('OTP verification successful. You can proceed to update your password.');
                setOpenSnackbar(true);
                navigate('/updatepassword')
            } catch (error) {
                console.error('Verify OTP error:', error);
                setSnackbarSeverity('error');
                setSnackbarMessage('Invalid or expired OTP. Please try again.');
                setOpenSnackbar(true);
            } finally {
                setLoading(false);
            }
        },
    });

    return (
        <div style={{ marginTop: '100px' }}>
            <div className='verify-otp-form'>
                <h1 className='verify-otp-head'>Verify OTP</h1>
                <form onSubmit={verifyOtpForm.handleSubmit} className='form'>
                    <div>
                        <TextField
                            className='TextField'
                            type='text'
                            name='otp'
                            label='OTP'
                            placeholder='Enter OTP'
                            required
                            onChange={verifyOtpForm.handleChange}
                            value={verifyOtpForm.values.otp}
                            onBlur={verifyOtpForm.handleBlur}
                        />
                    </div>
                    <br />
                    <div className='verify-otp-btn'>
                        <Button type='submit' disabled={loading}>
                            {loading ? <CircularProgress size={24} color="primary" /> : 'Verify'}
                        </Button>
                    </div>
                </form>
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

export default VerifyOtp;
