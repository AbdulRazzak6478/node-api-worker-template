const express = require("express");
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const envConfig = require("../config/env.config");
// const compression = require("compression");


const initExpressLoader = async (app) => {

    // Basic security headers
    app.use(helmet());

    // Enable CORS
    app.use(cors());

    // Parse JSON body
    app.use(express.json({ limit: "2mb" }));

    // URL-encoded body parser
    app.use(express.urlencoded({ extended: true }));

    // HTTP request logging (only for dev)
    if (envConfig.NODE_ENV === "development") {
        app.use(morgan("dev"));
    }
    app.get('/', (req, res) => {
        res.json({ message: 'Welcome to the API' });
    });

    // health route
    app.get('/health', (req, res) => {
        // detailed health info
        return res.json({
            status: 'ok',
            message: 'Express server is healthy',
            timestamp: new Date(),
            env: envConfig.NODE_ENV,
            version: "1.0.0",
            app: "Node Express Project Template",
            author: "ABDUL RAZZAK",
            license: "MIT"
        });
    });

    // Gzip compression
    // app.use(compression());
};

module.exports = initExpressLoader;