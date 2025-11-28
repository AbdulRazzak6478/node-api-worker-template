const { queueConfig, queueBaseKeys } = require("../config/queue.config");
const { publish } = require("../rabbitmq/publisher");
const { setupQueue } = require("../rabbitmq/setup-queues");

const setupNotificationQueue = async () => {
    try {
        // Implementation for setting up the notification queue
        const base = queueBaseKeys.notification;

        const channel = await setupQueue({ base });

        return channel;

    } catch (error) {
        console.error("Error setting up notification queue:", error);
        throw new Error(error?.message);
    }
};


const publishToNotificationQueue = async ({ payload, headers = {} }) => {

    try {
        await setupNotificationQueue();
        await publish({
            queueExchange: queueConfig[queueBaseKeys.notification].main?.exchange,
            queueRoutingKey: queueConfig[queueBaseKeys.notification].main?.routingKey,
            payload: payload,
            headers: headers
        });
        // Implementation for publishing a message to the notification queue
    } catch (error) {
        throw new Error(`failed to publish message into queue : ${queueBaseKeys.notification} - ${error?.message}`)
    }
};

const retryToNotificationQueue = async ({ payload, headers = {} }) => {
    try {
        await setupNotificationQueue();
        await publish({
            queueExchange: queueConfig[queueBaseKeys.notification].retries?.[0]?.exchange,
            queueRoutingKey: queueConfig[queueBaseKeys.notification].retries?.[0]?.routingKey,
            payload: payload,
            headers: headers
        });
        // Implementation for publishing a message to the notification queue
    } catch (error) {
        throw new Error(`failed to publish message into retry queue : ${queueBaseKeys.notification} - ${error?.message}`)
    }
}

const dlqToNotificationQueue = async ({ payload, headers = {} }) => {
    try {
        // Implementation for sending a message to the DLQ of the notification queue
        await setupNotificationQueue();
        await publish({
            queueExchange: queueConfig[queueBaseKeys.notification].dlq?.exchange,
            queueRoutingKey: queueConfig[queueBaseKeys.notification].dlq?.routingKey,
            payload: payload,
            headers: headers
        });
    } catch (error) {
        throw new Error(`failed to publish message into dlq queue : ${queueBaseKeys.notification} - ${error?.message}`)
    }
};

const notificationQueue = {
    setup: setupNotificationQueue,
    publish: publishToNotificationQueue,
    retry: retryToNotificationQueue,
    dlq: dlqToNotificationQueue,
};

module.exports = notificationQueue;