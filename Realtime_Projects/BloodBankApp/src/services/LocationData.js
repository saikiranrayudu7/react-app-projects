import axios from 'axios';

const baseURL = 'http://localhost:6002/location';

const LocationApi = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/json',
    },
});

const getStates = async () => {
    try {
        const response = await LocationApi.get('/states');
        return response.data;
    } catch (error) {
        console.error("Error fetching states:", error.message);
        throw error;
    }
};

/* By adding ?stateId=${stateId} to the endpoint URL, we pass the selected state ID as a query parameter. 
This change enables the backend to filter districts based on the selected state*/

const getDistricts = async (stateId) => {
    try {
        const response = await LocationApi.get(`/districts?stateId=${stateId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching districts:', error.message);
        throw error;
    }
};


const getTowns = async (districtId) => {
    try {
        const response = await LocationApi.get(`/towns?districtId=${districtId}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching towns:", error.message);
        throw error;
    }
};

const getSamithis = async (townId) => {
    try {
        const response = await LocationApi.get(`/samithis?townId=${townId}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching samithis:", error.message);
        throw error;
    }
};

export { getStates, getDistricts, getTowns, getSamithis };
