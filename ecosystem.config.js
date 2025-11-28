/**
 * PM2 Ecosystem Configuration
 * Supports both development and production
 * Automatically switches directories, watch mode, and environment variables
 */

module.exports = {
  apps: [
    // =====================
    // Main API Process
    // =====================
    {
      name: "api",
      script:
        process.env.NODE_ENV === "production"
          ? "./dist/main.js"
          : "./src/main.js",
      watch: process.env.NODE_ENV === "development", // watch only in dev
      env: {
        NODE_ENV: "development",
        PORT: 4001
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 4003
      },
      out_file: "./logs/api-out.log",
      error_file: "./logs/api-error.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss"
    },

    // =====================
    // Notification Worker
    // =====================
    {
      name: "worker:notification",
      script:
        process.env.NODE_ENV === "production"
          ? "./dist/workers/notification.worker.js"
          : "./src/workers/notification.worker.js",
      watch: process.env.NODE_ENV === "development",
      env: { NODE_ENV: "development" },
      env_production: { NODE_ENV: "production" },
      out_file: "./logs/worker-notification-out.log",
      error_file: "./logs/worker-notification-error.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss"
    },

    // =====================
    // Reminder Scheduler
    // =====================
    {
      name: "scheduler:reminder",
      script:
        process.env.NODE_ENV === "production"
          ? "./dist/schedulers/reminder.scheduler.js"
          : "./src/schedulers/reminder.scheduler.js",
      watch: process.env.NODE_ENV === "development",
      env: { NODE_ENV: "development" },
      env_production: { NODE_ENV: "production" },
      out_file: "./logs/scheduler-reminder-out.log",
      error_file: "./logs/scheduler-reminder-error.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss"
    }
  ]
};
