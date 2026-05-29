require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

async function connectDatabase() {
  if (process.env.USE_MEMORY_DB === 'true') {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    await mongoose.connect(mongod.getUri('subscribers'));
    console.log('Connected to in-memory MongoDB');
    return;
  }

  await mongoose.connect(process.env.DATABASE_URL);
  console.log('Connected to MongoDB');
}

async function start() {
  await connectDatabase();

  const app = express();
  app.use(express.json());
  app.use('/subscribers', require('./routes/subscribers'));

  app.listen(3000, () => {
    console.log('Server is running on port 3000');
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
