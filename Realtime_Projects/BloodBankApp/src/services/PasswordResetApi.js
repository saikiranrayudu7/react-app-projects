import axios from 'axios';

const baseURL = 'http://localhost:6001/api/password-reset';

const PasswordResetApi = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
    },
});


const initiatePasswordReset = async (email) => {
    try {
        const params = new URLSearchParams();
        params.append('email', email);

        const response = await PasswordResetApi.post('/initiate-reset', params);

        return response.data;
    } catch (error) {
        console.error("Error initiating password reset:", error);
        throw error;
    }
};


const verifyResetToken = async (resetToken) => {
    try {
        const params = new URLSearchParams();
        params.append('resetToken', resetToken);

        const response = await PasswordResetApi.post('/verify-reset-token', params);
        return response.data;
    } catch (error) {
        console.error('Error verifying reset token:', error);
        throw new Error('An error occurred while verifying reset token.');
    }
};

const updatePassword = async (newPassword) => {
    try {
        const params = new URLSearchParams();
        params.append('newPassword', newPassword);

        const response = await PasswordResetApi.post('/update-password', params);
        return response.data;
    } catch (error) {
        console.error('Error updating password:', error);
        throw new Error('An error occurred while updating password.');
    }
};

export { initiatePasswordReset, verifyResetToken, updatePassword }
