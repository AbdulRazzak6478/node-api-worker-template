const envConfig = require("./env.config");


// Helper function to build retry queue configurations
function buildRetry(name, version, delay) {
  return {
    delay,
    queue: `${name}-${version}-retry-${delay}ms-queue`,
    exchange: `${name}-${version}-retry-${delay}ms-exchange`,
    routingKey: `${name}-${version}-retry-${delay}ms-route`
  };
}

// Helper function to build a queue configuration
function buildQueue({ name, version, retriesDelays = [], dlq = false }) {
  let dlqObj = {
    queue: `${name}-${version}-dlq-queue`,
    exchange: `${name}-${version}-dlq-exchange`,
    routingKey: `${name}-${version}-dlq-routing`
  };
  return {
    main: {
      queue: `${name}-${version}-main-queue`,
      exchange: `${name}-${version}-main-exchange`,
      routingKey: `${name}-${version}-main-routing`
    },

    retries: retriesDelays?.map((delay) => buildRetry(name, version, delay)),

    dlq: dlq ? dlqObj : false
  };
}

const buildQueueBase = ({ value }) => {
    let name = ""

    if (envConfig.NODE_ENV === 'production') {
        name = `prod-${value}`;
    } else if (envConfig.NODE_ENV === 'development') {
        name = `dev-${value}`;
    } else {
        throw new Error("Invalid Environment");
    }

    return name;
}

const queueVersion = `v${envConfig.RABBITMQ_QUEUE_VERSION || '1'}`;
const notificationBaseName = buildQueueBase({ value: envConfig.RABBITMQ_NOTIFICATION });

// EX : {env}-{service}-{module}-{version}-{type}
// EX : dev-dispute-notification-v1-main-queue

// build queues
const notification = buildQueue({ name: notificationBaseName, version: queueVersion, retriesDelays: [3000, 10000], dlq: true });
// const webhook = buildQueue({ name: "template-webhook", version: "v1", retriesDelays: [], dlq: false });


// Define all queues here
const queueConfig = {

  notification,

  // Add more queues as needed
};

const queueTopology = {
  notification: {
    main: { exchange: true, queue: true },
    retries: [
      { name: "retry3s", delay: 3000 },
      { name: "retry10s", delay: 10000 }
    ],
    delayQueue: false,
    dlq: true
  },

  // monthlyReport: {
  //     main: { exchange: true, queue: true },
  //     retries: [],      // no retries
  //     delayQueue: true,
  //     dlq: true        // no dlq
  // },

  webhook: {
    main: { exchange: true, queue: true },
    retries: [],
    delayQueue: false,
    dlq: false
  },

  // reminder: {
  //     main: true,
  //     retries: [],      // only main queue
  //     dlq: true         // has main + DLQ
  // },
};

const queueBaseKeys = {
  notification: "notification",

  // all base keys here
};

// Export the queues with their respective methods
module.exports = {
  queueBaseKeys,
  queueConfig,
  queueTopology
};


/*
Note : For delay queue implementation, make sure to add the plugin 'rabbitmq-delayed-message-exchange' to your RabbitMQ server. without this plugin, delay queues will not function as expected.
*/