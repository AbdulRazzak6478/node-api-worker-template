const { reminderScheduler } = require("./reminder.scheduler");


const initSchedulers = () => {
    console.log("⏱ Initializing schedulers...");

    reminderScheduler();

    console.log("⏱ All schedulers initialized");
};

if (require.main === module) {
    initSchedulers();
}
module.exports = {
    initSchedulers
};