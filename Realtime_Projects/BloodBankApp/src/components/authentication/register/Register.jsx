import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import { Button, CircularProgress, Snackbar, Typography, MenuItem, FormControl, InputLabel, Select, TextField } from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import './Register.css';
import { register } from '../../../services/AuthenticationApi';
import { getStates, getDistricts, getTowns, getSamithis } from '../../../services/LocationData';


const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const CustomizedSnackbars = ({ open, onClose, severity = 'success', message }) => {
    return (
        <Snackbar
            open={open}
            autoHideDuration={6000}
            onClose={onClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
            <Alert onClose={onClose} severity={severity} sx={{ width: '100%', bottom: 0, left: '50%', transform: 'translateX(-50%)' }}>
                {message}
            </Alert>
        </Snackbar>
    );
};

function Register() {
    console.log('Register')
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const [snackbarSeverity, setSnackbarSeverity] = useState('success');
    const [snackbarMessage, setSnackbarMessage] = useState('');

    const closeSnackbar = () => {
        setOpenSnackbar(false);
    };

    // Use the API functions to fetch dynamic location data
    const [states, setStates] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [towns, setTowns] = useState([]);
    const [samithis, setSamithis] = useState([]);
    const [selectedState, setSelectedState] = useState('');
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const [selectedTown, setSelectedTown] = useState('');
    const [selectedSamithi, setSelectedSamithi] = useState('');

    // Fetch states when the component mounts
    useEffect(() => {
        const fetchStates = async () => {
            try {
                setLoading(true);
                const response = await getStates();
                setStates(response);
            } catch (error) {
                console.error('Error fetching states:', error.message);
            } finally {
                setLoading(false);
            }
        };

        // Fetch states when the component mounts
        fetchStates();
    }, []);

    // Fetch districts when a state is selected
    useEffect(() => {
        const fetchDistricts = async () => {
            try {
                setLoading(true);

                const response = await getDistricts(selectedState);
                console.log('Response:', response);
                setDistricts(response);
            } catch (error) {
                console.error('Error fetching districts:', error.message);
            } finally {
                setLoading(false);
            }
        };

        // Fetch districts only if a state is selected
        if (selectedState) {
            fetchDistricts();
        }
    }, [selectedState]);

    // Fetch towns when a district is selected
    useEffect(() => {
        const fetchTowns = async () => {
            try {
                setLoading(true);
                const response = await getTowns(selectedDistrict);
                setTowns(response);
            } catch (error) {
                console.error('Error fetching towns:', error.message);
            } finally {
                setLoading(false);
            }
        };

        // Fetch towns only if a district is selected
        if (selectedDistrict) {
            fetchTowns();
        }
    }, [selectedDistrict]);

    // Fetch samithis when a town is selected
    useEffect(() => {
        const fetchSamithis = async () => {
            try {
                setLoading(true);
                const response = await getSamithis(selectedTown);
                setSamithis(response);
            } catch (error) {
                console.error('Error fetching samithis:', error.message);
            } finally {
                setLoading(false);
            }
        };

        // Fetch samithis only if a town is selected
        if (selectedTown) {
            fetchSamithis();
        }
    }, [selectedTown]);


    const validate = (values) => {
        const errors = {};

        // Validate phone number
        if (values.phone.length !== 10) {
            errors.phone = 'Phone number must be 10 digits';
        }

        return errors;
    };

    const onSubmit = async (values, { setSubmitting }) => {

        const dataWithoutConfirmPassword = { ...values };

        // Include selected values in the form data
        dataWithoutConfirmPassword.state = selectedState;
        dataWithoutConfirmPassword.district = selectedDistrict;
        dataWithoutConfirmPassword.town = selectedTown;
        dataWithoutConfirmPassword.samithi = selectedSamithi;

        // Remove the confirmPassword field from the cloned object
        delete dataWithoutConfirmPassword.confirmPassword;

        console.log('Data Without Confirm Password:', dataWithoutConfirmPassword);
        try {
            setLoading(true);

            // Updated field name to be consistent
            const response = await register({
                ...dataWithoutConfirmPassword,
            });

            console.log('Response:', response);

            if (response.message === 'User Registered Successfully') {
                console.log('Registration successful:', response);
                setSnackbarSeverity('success');
                setSnackbarMessage(response.message + ', Redirecting to login...');
                setOpenSnackbar(true);

                setTimeout(() => {
                    navigate('/login');
                }, 3000);
            }
        } catch (error) {
            console.error('Registration error:', error);

            if (error.response) {
                // The request was made and the server responded with a status code
                const status = error.response.status;

                if (status === 409) {
                    // HTTP status code for conflict (user already exists)
                    setSnackbarSeverity('error');
                    setSnackbarMessage(error.response.data.message);
                } else {
                    setSnackbarSeverity('error');
                    setSnackbarMessage('An unexpected error occurred. Please try again.');
                }
            } else if (error.request) {
                // The request was made but no response was received
                setSnackbarSeverity('error');
                setSnackbarMessage(error.message + ', Try again'); // Use the network error message from the backend
            } else {
                // Something happened in setting up the request that triggered an Error
                setSnackbarSeverity('error');
                setSnackbarMessage('An unexpected error occurred. Please try again.');
            }

            setOpenSnackbar(true);
            setSubmitting(false); // Reset form submission status
        } finally {
            setLoading(false);
        }
    };

    const registerForm = useFormik({
        initialValues: {
            fullName: {
                first: '',
                last: '',
              },
            state: selectedState,
            district: '',
            town: '',
            samithi: '',
            role: 'customer', 
            email: '',
            phone: '',
            dob: '',
            gender: '',
            password: '',
            confirmPassword: '',
        },
        validate,
        onSubmit,
    });

    return (
        <div style={{ marginTop: '100px' }}>
            <div className='register-form'>
                <h1 className='register-head'>Register</h1>
                <form onSubmit={registerForm.handleSubmit} className='form'>
                    <div>
                        <TextField
                            className='TextField'
                            type='text'
                            name='fullName.first'
                            label='First Name'
                            placeholder='Enter First Name'
                            required
                            onChange={registerForm.handleChange}
                            value={registerForm.values.fullName.first}
                            onBlur={registerForm.handleBlur}
                        />
                    </div>
                    <br />

                    <div>
                        <TextField
                            className='TextField'
                            type='text'
                            name='fullName.last'
                            label='Last Name'
                            placeholder='Enter Last Name'
                            required
                            onChange={registerForm.handleChange}
                            value={registerForm.values.fullName.last}
                            onBlur={registerForm.handleBlur}
                        />
                    </div>
                    <br />

                    {/* State Dropdown */}
                    <div>
                        <FormControl fullWidth>
                            <InputLabel htmlFor="state">State</InputLabel>
                            <Select
                                value={selectedState}
                                onChange={(e) => {
                                    setSelectedState(e.target.value);
                                    // Reset districts, towns, and samithis when state changes
                                    setSelectedDistrict('');
                                    setSelectedTown('');
                                    setSelectedSamithi('');
                                    setDistricts([]);
                                    setTowns([]);
                                    setSamithis([]);
                                }}
                                label="State"
                            >
                                <MenuItem value="">
                                    <em>Select State</em>
                                </MenuItem>
                                {states.map((state) => (
                                    <MenuItem key={state.id} value={state.id}>
                                        {state.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </div>
                    <br />

                    {/* District Dropdown */}
                    <div>
                        <FormControl fullWidth>
                            <InputLabel htmlFor="district">District</InputLabel>
                            <Select
                                value={selectedDistrict}
                                onChange={(e) => {
                                    setSelectedDistrict(e.target.value);
                                    // Reset towns and samithis when district changes
                                    setSelectedTown('');
                                    setSelectedSamithi('');
                                    setTowns([]);
                                    setSamithis([]);
                                }}
                                label="District"
                            >
                                <MenuItem value="">
                                    <em>Select District</em>
                                </MenuItem>
                                {districts.map((district) => (
                                    <MenuItem key={district.id} value={district.id}>
                                        {district.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </div>
                    <br />

                    {/* Town Dropdown */}
                    <div>
                        <FormControl fullWidth>
                            <InputLabel htmlFor="town">Town</InputLabel>
                            <Select
                                value={selectedTown}
                                onChange={(e) => {
                                    setSelectedTown(e.target.value);
                                    // Reset samithis when town changes
                                    setSelectedSamithi('');
                                    setSamithis([]);
                                }}
                                label="Town"
                            >
                                <MenuItem value="">
                                    <em>Select Town</em>
                                </MenuItem>
                                {towns.map((town) => (
                                    <MenuItem key={town.id} value={town.id}>
                                        {town.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </div>
                    <br />

                    {/* Samithi Dropdown */}
                    <div>
                        <FormControl fullWidth>
                            <InputLabel htmlFor="samithi">Samithi</InputLabel>
                            <Select
                                value={selectedSamithi}
                                onChange={(e) => setSelectedSamithi(e.target.value)}
                                label="Samithi"
                            >
                                <MenuItem value="">
                                    <em>Select Samithi</em>
                                </MenuItem>
                                {samithis.map((samithi) => (
                                    <MenuItem key={samithi.id} value={samithi.id}>
                                        {samithi.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </div>
                    <br />

                    <div>
                        <TextField
                            className='TextField'
                            type='email'
                            name='email'
                            label='Email'
                            placeholder='Enter Email'
                            required
                            onChange={registerForm.handleChange}
                            value={registerForm.values.email}
                            onBlur={registerForm.handleBlur}
                        />
                    </div>
                    <br />

                    <div>
                        <TextField
                            className='TextField'
                            type='text'
                            name='phone'
                            label='Phone'
                            placeholder='Enter Phone'
                            required
                            onChange={registerForm.handleChange}
                            value={registerForm.values.phone}
                            onBlur={registerForm.handleBlur}
                        />
                        {registerForm.touched.phone && registerForm.errors.phone ? (
                            <Typography variant="caption" color="error">
                                {registerForm.errors.phone}
                            </Typography>
                        ) : null}
                    </div>
                    <br />

                    {/* Date of Birth */}
                    <div>
                        <TextField
                            className='TextField'
                            type='date'
                            name='dob'
                            label='Date of Birth'
                            required
                            onChange={registerForm.handleChange}
                            value={registerForm.values.dob}
                            onBlur={registerForm.handleBlur}
                            InputLabelProps={{ shrink: true }}  // This ensures the label doesn't overlap the input
                            inputProps={{ placeholder: '' }}    // Set placeholder to an empty string
                        />
                    </div>
                    <br />

                    {/* Gender */}
                    <div>
                        <FormControl fullWidth>
                            <InputLabel htmlFor="gender">Gender</InputLabel>
                            <Select
                                value={registerForm.values.gender}
                                onChange={(e) => registerForm.setFieldValue('gender', e.target.value)}
                                label="Gender"
                                required
                            >
                                <MenuItem value="">
                                    <em>Select Gender</em>
                                </MenuItem>
                                <MenuItem value="male">Male</MenuItem>
                                <MenuItem value="female">Female</MenuItem>
                            </Select>
                        </FormControl>
                    </div>
                    <br />

                    <div>
                        <TextField
                            className='TextField'
                            type='password'
                            name='password'
                            label='Password'
                            placeholder='Enter Password'
                            required
                            onChange={registerForm.handleChange}
                            value={registerForm.values.password}
                            onBlur={registerForm.handleBlur}
                        />
                    </div>
                    <br />
                    <div>
                        <TextField
                            className='TextField'
                            type='password'
                            name='confirmPassword'
                            label='Confirm Password'
                            placeholder='Enter Password'
                            required
                            onChange={registerForm.handleChange}
                            value={registerForm.values.confirmPassword}
                            onBlur={registerForm.handleBlur}
                        />
                    </div>
                    <br />
                    <div className='register-btn'>
                        <Button type='submit' disabled={loading}>
                            {loading ? <CircularProgress size={24} color="primary" /> : 'Register'}
                        </Button>
                    </div>
                </form>
                <p>If already an user, Login here!
                    <Link to="/login">
                        <Button>
                            Login
                        </Button>
                    </Link>
                </p>

            </div>

            <CustomizedSnackbars open={openSnackbar} onClose={closeSnackbar} severity={snackbarSeverity} message={snackbarMessage} />
        </div>
    );
}

export default Register;
