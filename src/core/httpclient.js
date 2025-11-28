const axios = require('axios');
const Logger = require('@core/logger');


/**
 * Centralized Axios HTTP Client
 * Used by all 3rd-party integrations (PayU, GST, SendGrid, etc.)
 */

const httpClient = axios.create({
    timeout: 10000, // 10 seconds default timeout
    headers: {
        'Content-Type': 'application/json',
    },
});

// ✅ Request Interceptor
httpClient.interceptors.request.use(
    (config) => {
        // Add any default headers or token logic here
        Logger.info(`➡️ [${config.method?.toUpperCase()}] ${config.url}`);

        return config;
    },
    (error) => {
        Logger.error(`❌ Request error: ${error.message}`);
        return Promise.reject(error);
    }
);

// ✅ Response Interceptor
httpClient.interceptors.response.use(
    (response) => {
        // console.log("HTTP Client Response Success:", response);
        const { config, status } = response;
        Logger.info(`✅ [${config.method?.toUpperCase()}] ${config.url} (${status})`);
        return response;
    },
    (error) => {
        const { config, response } = error;
        // console.log("HTTP Client Response Error:", error);
        const status = response?.status;
        const url = config?.url || 'unknown URL';

        if (status) {
            Logger.error(`❌ [${config?.method?.toUpperCase()}] ${url} (${status})`);
            Logger.debug('Response data:', response?.data);
        } else {
            Logger.error(`❌ Network/timeout error for ${url}: ${error.message}`);
        }

        // Normalize error
        const normalizedError = new Error(
            response?.data?.message || error.message || 'HTTP Request Failed'
        );
        normalizedError.status = status || 500;
        normalizedError.data = response?.data || null;

        return Promise.reject(normalizedError);
    }
);

module.exports = httpClient;
