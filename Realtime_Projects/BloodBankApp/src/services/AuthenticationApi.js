import axios from 'axios';

const baseURL = 'http://localhost:6001/auth/user';

const AuthenticationApi = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/json',
    },
});

const login = async (credentials) => {
    try {
        const response = await AuthenticationApi.post('/login', credentials);
        console.log(response.data)
        return response.data;
    } catch (error) {
        console.error("Error during login:", error.message);
        throw error;
    }
};

const register = async (userData) => {
    try {
        const response = await AuthenticationApi.post('/register', userData);
        return response.data;
    } catch (error) {
        console.error("Error during registration:", error.message);
        throw error;
    }
};

export function setDob(dob){
    localStorage.setItem('dob', dob);
}

export function getDob()
{
    return localStorage.getItem('dob');
}

export function removeDob()
{
    localStorage.removeItem('dob');
}

export function setEmail(email) {
    localStorage.setItem('email', email);
}

export function getEmail() {
    return localStorage.getItem('email');
}

export function removeEmail() {
    localStorage.removeItem('email');
}

export function setPhone(phone) {
    localStorage.setItem('phone', phone);
}

export function getPhone() {
    return localStorage.getItem('phone');
}

export function removePhone() {
    localStorage.removeItem('phone');
}

export function setToken(token) {
    localStorage.setItem('jwtToken', token);
}

export function getToken() {
    return localStorage.getItem('jwtToken');
}

export function removeToken() {
    localStorage.removeItem('jwtToken');
}

export function setRole(role) {
    localStorage.setItem('userRole', role);
}

export function getRole() {
    return localStorage.getItem('userRole');
}

export function removeRole() {
    localStorage.removeItem('userRole');
}

export function setFirstName(name) {
    localStorage.setItem('first', name);
}

export function getFirstName() {
    return localStorage.getItem('first');
}

export function removeFirstName() {
    localStorage.removeItem('first');
}

export function setLastName(name) {
    localStorage.setItem('last', name);
}

export function getLastName() {
    return localStorage.getItem('last');
}

export function removeLastName() {
    localStorage.removeItem('last');
}

export function tokenExpired(token) {
    if (token === null) {
        return true;
    }
    const expiry = JSON.parse(atob(token.split('.')[1])).exp;
    return Math.floor(new Date().getTime() / 1000) >= expiry;
}

export { login, register };
