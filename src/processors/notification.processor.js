

async function notificationProcessor(data) {
  console.log("Processing notification:", data);

  // Example heavy logic
  // - Call payment gateway
  // - Update DB
  // - Push notifications
  // - Add follow-up job

  return true;
}

module.exports = { notificationProcessor };