/**
 * env.js — Environment configuration (CommonJS)
 *
 * This module centralizes loading, validation and exposure of environment variables
 * used across the application. It:
 *  - loads a .env.{NODE_ENV} file (if present),
 *  - provides a helper getEnv(key, defaultValue) that throws if a required variable is missing,
 *  - collects the values into a single `env` object to be exported.
 *
 * Migration notes for CommonJS:
 *  - Replace top-level ESM imports with:
 *      const dotenv = require('dotenv');
 *      const path = require('path');
 *      const fs = require('fs');
 *  - Replace the ESM export at the bottom with:
 *      module.exports = env;
 *
 * Usage:
 *  const env = require('../config/env');
 *  const { PORT, DATABASE_URL } = env;
 */

const dotSetup = require('dotenv');
const path = require('path');
const fs = require('fs');

let environment = '';
environment = 'development';
// environment = 'production';

const NODE_ENVIRONMENT = process.env.NODE_ENV || environment;
const envFile = path.resolve(process.cwd(), `.env.${NODE_ENVIRONMENT}`);

dotSetup.config({ path: envFile });
if (fs.existsSync(envFile)) {
    console.log(`✅ Loaded ${NODE_ENVIRONMENT} environment from .env.${NODE_ENVIRONMENT} file`);
} else {
    console.warn(`⚠️ Environment file not found for NODE_ENV=${NODE_ENVIRONMENT}`);
}

const getEnv = (key, defaultValue) => {
    const value = process.env[key] || defaultValue;
    if (!value) {
        throw new Error(`Environment variable ${key} is not set`);
    }
    return value;
};


const NODE_ENV = getEnv("NODE_ENV", "development");
const PORT = getEnv("PORT", "4001");

const RABBITMQ_URL = getEnv("RABBITMQ_URL", "amqp://guest:guest@localhost:5672");
const RABBITMQ_NOTIFICATION = getEnv("RABBITMQ_NOTIFICATION", "dispute-notification");


// just add it
const envConfig = {

    NODE_ENV,
    PORT,

    RABBITMQ_URL,
    RABBITMQ_NOTIFICATION
}

module.exports = envConfig;