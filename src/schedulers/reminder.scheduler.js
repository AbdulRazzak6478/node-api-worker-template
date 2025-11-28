const cron = require("node-cron");

const reminderScheduler = () => {
    cron.schedule("*/5 * * * *", () => {
        const date = new Date();
        const istDate = new Date(date.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
        const formattedDate = istDate;
        console.log("📩 Running reminder job on every 5 minutes", formattedDate);
        // call service or queue processor
    });
};

module.exports = {
    reminderScheduler
}