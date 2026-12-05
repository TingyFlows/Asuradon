
require('dotenv').config();

const { MongoClient } = require('mongodb');

// Read our MongoDB connection settings
const uri = process.env.MONGODB_URI;
const databaseName = process.env.DB_NAME || 'asuradon';

async function setupGallery() {
  if (!uri) {
    console.error('Missing MONGODB_URI in .env');
    return;
  }

  const client = new MongoClient(uri);

  try {
    console.log('Connecting to MongoDB...');

    await client.connect();

    // Select the ASURADON database
    const db = client.db(databaseName);

    // Select our Gallery collection
    const gallery = db.collection('gallery_submissions');

    // Create one example Gallery submission
    const examplePost = {
      title: 'Rosanhart Manor',
      category: 'Buildings',
      uploader: 'ASURADON Demo',
      settlementName: 'Rosanhart Manor',
      description: 'An example settlement Gallery post.',
      images: [
        'images/gallery/building-01.png',
        'images/gallery/asuradonbuilding01.png'
      ],
      status: 'approved',
      demoId: 'lesson7b-example',
      submittedAt: new Date()
    };

    // Avoid creating duplicates when testing again
    const result = await gallery.updateOne(
      { demoId: 'lesson7b-example' },
      { $setOnInsert: examplePost },
      { upsert: true }
    );

    if (result.upsertedCount > 0) {
      console.log('Example Gallery post saved!');
    } else {
      console.log('Example Gallery post already exists.');
    }

    // Read the document back from MongoDB
    const savedPost = await gallery.findOne({
      demoId: 'lesson7b-example'
    });

    console.log('Saved Gallery document:', savedPost);

  } catch (error) {
    console.error('Database error:', error.message);

  } finally {
    await client.close();
  }
}

setupGallery();
