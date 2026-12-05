
require('dotenv').config();

const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;

async function testConnection() {
  if (!uri) {
    console.log('Missing MongoDB connection string!');
    return;
  }

  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000
  });

  try {
    console.log('Connecting to MongoDB Atlas...');

    await client.connect();

    await client.db('asuradon').command({ ping: 1 });

    console.log('MongoDB connection successful!');

  } catch (error) {
    console.error('Connection failed:', error.message);

  } finally {
    await client.close();
  }
}

testConnection();
