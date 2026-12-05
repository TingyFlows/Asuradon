
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

// Create our Express application
const app = express();

app.use(cors({
  origin: 'http://localhost:4200'
}));

const port = 3000;

// Read the private MongoDB connection settings
const uri = process.env.MONGODB_URI;
const databaseName = process.env.DB_NAME || 'asuradon';

// Allow Express to understand JSON
app.use(express.json());

// Create the MongoDB client
const client = uri ? new MongoClient(uri, {
  serverSelectionTimeoutMS: 10000
}) : null;

// This variable will hold our Gallery collection
let galleryCollection;

// Welcome route
app.get('/', (req, res) => {
  res.send('Welcome to the ASURADON Backend');
});

// Health-check route
app.get('/api/health', (req, res) => {
  res.json({
    server: 'ASURADON',
    status: 'working',
    message: 'Gallery API is connected to MongoDB'
  });
});

// LESSON 7C — Get approved Gallery posts from MongoDB
app.get('/api/gallery', async (req, res) => {
  try {

    // Find only approved submissions
    const posts = await galleryCollection
      .find({ status: 'approved' })
      .project({
        title: 1,
        category: 1,
        uploader: 1,
        characterName: 1,
        settlementName: 1,
        description: 1,
        images: 1,
        status: 1,
        submittedAt: 1
      })
      .sort({ submittedAt: -1 })
      .toArray();

    // Convert MongoDB IDs into strings
    const gallery = posts.map(post => ({
      ...post,
      _id: post._id.toString()
    }));

    // Return Gallery data as JSON
    res.json({
      success: true,
      count: gallery.length,
      gallery: gallery
    });

  } catch (error) {
    console.error('Gallery API error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Unable to load Gallery submissions'
    });
  }
});

// Connect to MongoDB before starting Express
async function startServer() {
  if (!client) {
    console.error('Missing MONGODB_URI in .env');
    return;
  }

  try {
    console.log('Connecting to MongoDB Atlas...');

    await client.connect();

    const db = client.db(databaseName);

    // Verify that MongoDB responds
    await db.command({ ping: 1 });

    // Select the collection created in Lesson 7B
    galleryCollection = db.collection(
      'gallery_submissions'
    );

    console.log('MongoDB connected successfully!');

    // Start Express only after MongoDB connects
    app.listen(port, () => {
      console.log(
        `ASURADON API running at http://localhost:${port}`
      );
    });

  } catch (error) {
    console.error(
      'Backend startup failed:',
      error.message
    );

    await client.close();
    process.exitCode = 1;
  }
}

// Run the backend
startServer();
