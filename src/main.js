const envConfig = require("./config/env.config");
const app = require("./app");
const initLoaders = require("./loaders");

const PORT = envConfig.PORT || 3000;

const startServer = async () => {
  try {
    // Initialize all loaders: DB, Express middlewares, Routes, etc.
    await initLoaders(app);
    const test = "Server is running";

    // Start listening
    app.listen(PORT, () => {
      console.log(`🚀 Server started on port http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log("❌ Failed to start server:", error?.message);
    process.exit(1);
  }
};

startServer();
