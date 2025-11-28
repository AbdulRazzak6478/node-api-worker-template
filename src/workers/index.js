const { notificationWorker } = require("./notification.worker")


const initWorkers = async () => {
    // Initialize various workers here
    try {
        console.log("⏱ Initializing workers...");

        await notificationWorker();

        console.log("⏱ All workers initialized");
    } catch (error) {
        console.error("❌ Failed to initialize Notification Worker:", error);
    }
}

module.exports = initWorkers;