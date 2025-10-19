import axios from 'axios';
import { getEmail } from './AuthenticationApi';

const baseURL = 'http://localhost:6001/auth/user';

export const getUserInfo = async () => {
  const email = getEmail();  // Retrieve the email from localStorage
  try {
    const response = await axios.get(`${baseURL}/getUserDetails`, {
      params: { email },  // Include email as a query parameter
    });
    return response.data;
  } catch (error) {
    throw new Error('Error fetching user information');
  }
};
