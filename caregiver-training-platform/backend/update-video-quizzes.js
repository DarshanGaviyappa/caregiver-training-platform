const mongoose = require('mongoose');
const TrainingModule = require('./src/models/TrainingModule');
require('dotenv').config();

async function updateVideoQuizzes() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/caregiver_training');
    
    // Add quiz to Hand Washing Technique
    await TrainingModule.updateOne(
      { 'title.en': 'Hand Washing Technique' },
      {
        $set: {
          quiz: [
            {
              question: { en: 'How long should you scrub your hands with soap?' },
              options: [
                { key: 'A', text: { en: '5 seconds' }, isCorrect: false },
                { key: 'B', text: { en: 'At least 20 seconds' }, isCorrect: true },
                { key: 'C', text: { en: '1 minute' }, isCorrect: false }
              ],
              explanation: { en: 'Scrub for at least 20 seconds - about the time to sing Happy Birthday twice.' },
              orderIndex: 1
            }
          ]
        }
      }
    );

    // Add quiz to Understanding Body Mechanics
    await TrainingModule.updateOne(
      { 'title.en': 'Understanding Body Mechanics' },
      {
        $set: {
          quiz: [
            {
              question: { en: 'What is the correct way to lift a heavy object?' },
              options: [
                { key: 'A', text: { en: 'Bend at the waist' }, isCorrect: false },
                { key: 'B', text: { en: 'Bend at the knees and keep back straight' }, isCorrect: true },
                { key: 'C', text: { en: 'Twist while lifting' }, isCorrect: false }
              ],
              explanation: { en: 'Always bend at the knees and use your leg muscles while keeping your back straight.' },
              orderIndex: 1
            }
          ]
        }
      }
    );

    // Medication Safety already has quiz from seed-video-modules.js

    console.log('✅ Quizzes added to all modules!');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

updateVideoQuizzes();