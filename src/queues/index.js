const notificationQueue = require("./notification.queue");


// Export the queues with their respective methods
const queues = {

  notification: {
    setup: notificationQueue.setup,
    publish: notificationQueue.publish,
    retry: notificationQueue.retry,
    dlq: notificationQueue.dlq,
    delay: null // Not implemented
  },

}

module.exports = queues;