import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust the base URL as needed

export const getConnectedDevices = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/devices`);
        return response.data;
    } catch (error) {
        console.error('Error fetching connected devices:', error);
        throw error;
    }
};

export const reportAnomaly = async (deviceId, anomalyData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/anomalies`, {
            deviceId,
            anomalyData,
        });
        return response.data;
    } catch (error) {
        console.error('Error reporting anomaly:', error);
        throw error;
    }
};