const app = require('./src/app');
const connectDB = require('./src/config/db');
const env = require('./src/config/env');
const mongoose = require('mongoose');

async function startServer() {
  await connectDB();

  const server = app.listen(env.port, () => {
    console.log(`VAS API listening on port ${env.port}`);
  });

  async function shutdown(signal) {
    console.log(`${signal} received; closing server`);
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  }

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

startServer().catch((error) => {
  console.error('API startup failed:', error.message);
  process.exit(1);
});
