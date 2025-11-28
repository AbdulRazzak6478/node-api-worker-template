const routes = require('../routes');
const logger = require('../core/logger');
const initExpressLoader = require('./express.loader');
const queues = require('../queues');
const initWorkers = require('../workers');
const { initSchedulers } = require('../schedulers');

async function initLoaders(app) {
    logger.info('Initializing Loaders...');

    // Initialize Express middlewares
    await initExpressLoader(app);
    // logger.info("🧰 Express middlewares initialized");

    // Load Routes for the app
    app.use('/api', routes);

    app.get('/test', async(req, res) => {

        await queues.notification.publish({ payload: { text: 'Test notification from / route' } });
        // await queues.notification.retry({ payload : { test: "testing retry logic in retry queue n notification"}, headers:{ "x-retry-count" : 6}})
        // res.send('Server is up and running!');
        res.json({ message: 'Server is up and running!' });
    });
    // logger.info('Routes loaded');

    // DB Initialization
    // await initDB();
    // logger.info('Database initialized');

    // initialize rabbit MQ workers
    // initWorkers();

    // initialize schedulers
    // initSchedulers();


    logger.info('All Infrastructure loaders initialized successfully.');
}

module.exports = initLoaders;
