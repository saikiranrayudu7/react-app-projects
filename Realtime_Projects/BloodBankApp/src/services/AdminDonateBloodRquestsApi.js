import axios from 'axios';
import { getToken } from './AuthenticationApi';

class AdminDonateBloodRquestsApi {
  baseUrl = 'http://localhost:8088/api/donateblood/';

  async getUserTicketsToAdmin(state, district, town, samithi) {
    const finalUrl = `${this.baseUrl}fetchuserticketstoadmin`;
    const headers = this.getHeader();

    try {
      // Log the data before making the API call
      console.log('Data sent to backend:', { state, district, town, samithi });

      const response = await axios.get(finalUrl, { headers, params: { state, district, town, samithi } });
      console.log(response.data);
      return response.data;
    } catch (error) {
      console.error('Error getting tickets:', error);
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

export default AdminDonateBloodRquestsApi;