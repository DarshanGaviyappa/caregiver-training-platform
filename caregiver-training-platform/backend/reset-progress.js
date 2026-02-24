const mongoose = require('mongoose');
const UserProgress = require('./src/models/UserProgress');
const User = require('./src/models/User');
require('dotenv').config();

async function resetProgress() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Reset all user progress
    await UserProgress.deleteMany({});
    console.log('🗑️  Cleared all progress');

    // Reset all user points
    await User.updateMany({}, {
      'points.totalPoints': 0,
      'points.currentLevel': 1
    });
    console.log('🔄 Reset all user points to 0');

    console.log('✅ Done! You can now start modules fresh');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

resetProgress();