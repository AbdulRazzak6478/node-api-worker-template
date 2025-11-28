const { consume } = require("../rabbitmq/consumer");
const { queueConfig, queueBaseKeys } = require("../config/queue.config.js");
const queues = require("../queues/index.js");
const processors = require("../processors/index.js");


const processNotification = async ({ data, headers }) => {
    try {
        console.log("Processing notification:", data, headers);
        await processors.notificationProcessor(data);
    } catch (error) {
        console.log("Error in processing notification : ", error?.message);
        try {

            // Track retries via headers
            const headers = headers || {};
            const retries = headers["x-retry-count"] || 1;
            if (retries < 3) {
                // Send to retry queue with incremented retry count
                await queues.notification.retry({ payload: data, headers: { ...headers, "x-retry-count": retries + 1 } })
                console.log(`🔄 Message sent to retry queue for (attempt ${retries + 1})`);
            } else {
                // Send to DLQ
                await queues.notification.dlq({ payload: data, headers: { ...headers, "x-retry-count": retries + 1 } })
                console.log("🚨 Message sent to DLQ after max retries");
            }
        } catch (error) {
            throw new error;
        }
    }
};

async function notificationWorker() {
    try {

        await consume({
            base: queueBaseKeys.notification,
            queue: queueConfig[queueBaseKeys.notification].main?.queue,
            handler: processNotification
        });
    } catch (error) {
        throw new Error(error?.message)
    }

}


if (require.main === module) {
    notificationWorker();
}
module.exports = {
    notificationWorker,
};
