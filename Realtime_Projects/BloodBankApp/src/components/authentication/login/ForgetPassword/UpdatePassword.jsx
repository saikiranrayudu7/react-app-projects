import React, { useState } from 'react';
import { useFormik } from 'formik';
import { Button, TextField, CircularProgress, Snackbar } from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import { updatePassword } from '../../../../services/PasswordResetApi';
import { useNavigate } from 'react-router-dom';

const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const UpdatePassword = () => {
    const [loading, setLoading] = useState(false);
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState('success');
    const [snackbarMessage, setSnackbarMessage] = useState('');

    const navigate = useNavigate();

    const closeSnackbar = () => {
        setOpenSnackbar(false);
    };

    const updatePasswordForm = useFormik({
        initialValues: {
            newPassword: '',
        },
        onSubmit: async (values) => {
            try {
                setLoading(true);
                await updatePassword(values.newPassword);
                setSnackbarSeverity('success');
                setSnackbarMessage('Password updated successfully.');
                setOpenSnackbar(true);
                navigate('/login')
            } catch (error) {
                console.error('Update Password error:', error);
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
            <div className='update-password-form'>
                <h1 className='update-password-head'>Update Password</h1>
                <form onSubmit={updatePasswordForm.handleSubmit} className='form'>
                    <div>
                        <TextField
                            className='TextField'
                            type='password'
                            name='newPassword'
                            label='New Password'
                            placeholder='Enter New Password'
                            required
                            onChange={updatePasswordForm.handleChange}
                            value={updatePasswordForm.values.newPassword}
                            onBlur={updatePasswordForm.handleBlur}
                        />
                    </div>
                    <br />
                    <div className='update-password-btn'>
                        <Button type='submit' disabled={loading}>
                            {loading ? <CircularProgress size={24} color="primary" /> : 'Update Password'}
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

export default UpdatePassword;
