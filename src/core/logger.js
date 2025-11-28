const fs = require('fs');
const path = require('path');
const { createLogger, format, transports } = require('winston');

/**
 * src/core/logger.js
 *
 * Winston logger configured for whole project.
 *
 * Usage:
 *   const logger = require('./core/logger');
 *   logger.info('message');
 *   // or create a child with label
 *   const child = logger.child({ label: 'my-module' });
 *   child.debug('debug message');
 *
 * Also compatible with morgan:
 *   app.use(morgan('combined', { stream: logger.stream }));
 */


const { combine, timestamp, label, printf, splat, errors, colorize, json } = format;

const LOG_DIR = process.env.LOG_DIR || path.join(process.cwd(), 'logs');
const NODE_ENV = process.env.NODE_ENV || 'development';
const LOG_LEVEL = process.env.LOG_LEVEL || (NODE_ENV === 'development' ? 'debug' : 'info');

// ensure log directory exists
try {
    if (!fs.existsSync(LOG_DIR)) {
        fs.mkdirSync(LOG_DIR, { recursive: true });
    }
} catch (err) {
    // if we cannot create a dir, continue and rely on console transport
    // eslint-disable-next-line no-console
    console.error('Could not create log directory', err);
}

const fileFormat = combine(
    timestamp(),
    errors({ stack: true }),
    splat(),
    json()
);

const consoleFormat = combine(
    colorize(),
    timestamp(),
    errors({ stack: true }),
    splat(),
    printf(({ timestamp: ts, level, message, stack, ...meta }) => {
        const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
        return `${ts} [${level}]: ${stack || message}${metaStr}`;
    })
);

const loggerTransports = [];

// Console transport (always)
loggerTransports.push(
    new transports.Console({
        level: LOG_LEVEL,
        format: consoleFormat,
        handleExceptions: true
    })
);

// File transports (rotate by size using maxsize + maxFiles)
loggerTransports.push(
    new transports.File({
        filename: path.join(LOG_DIR, 'error.log'),
        level: 'error',
        format: fileFormat,
        handleExceptions: true,
        maxsize: 5 * 1024 * 1024, // 5MB
        maxFiles: 5
    })
);

loggerTransports.push(
    new transports.File({
        filename: path.join(LOG_DIR, 'combined.log'),
        level: LOG_LEVEL,
        format: fileFormat,
        maxsize: 10 * 1024 * 1024, // 10MB
        maxFiles: 5
    })
);

const logger = createLogger({
    level: LOG_LEVEL,
    levels: undefined, // use winston defaults
    format: fileFormat,
    transports: loggerTransports,
    exitOnError: false
});

// stream for morgan or other middleware that expects a writable stream
logger.stream = {
    write: (message) => {
        // morgan includes a newline at the end
        logger.info(message.trim());
    }
};

module.exports = logger;