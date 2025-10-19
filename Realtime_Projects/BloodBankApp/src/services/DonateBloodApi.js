import axios from 'axios';
import { getToken } from './AuthenticationApi';

class DonateBloodApi {
  baseUrl = 'http://localhost:8088/api/donateblood/';

  async addTicket(ticket) {
    const finalUrl = `${this.baseUrl}donatebloodformdata`;
    const headers = this.getHeader();

    try {
      const response = await axios.post(finalUrl, ticket, { headers });
      console.log('Response:', response.data);
      return response;
    } catch (error) {
      console.error('Error adding ticket:', error.response?.data || error.message);
      console.error('Error:', error);
      throw error;
    }

  }

  async getAllDonateBloodFormsOfUser(email) {
    const finalUrl = `${this.baseUrl}donatebloodformdata`;
    const headers = this.getHeader();

    try {
      const response = await axios.get(finalUrl, { headers, params: { email } });
      return response.data;
    } catch (error) {
      console.error('Error getting tickets:', error);
      throw error;
    }
  }

  async getAllTickets() {
    const finalUrl = `${this.baseUrl}alldonatebloodformdata`;
    const headers = this.getHeader();

    try {
      return await axios.get(finalUrl, { headers });
    } catch (error) {
      console.error('Error getting all tickets:', error);
      throw error;
    }
  }

  getHeader() {
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getToken()}`,
    };
    return headers;
  }
}

export default DonateBloodApi;