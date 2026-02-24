const mongoose = require('mongoose');
const TrainingModule = require('./src/models/TrainingModule');
require('dotenv').config();

async function seedVideoModules() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/caregiver_training');
    console.log('✅ Connected to MongoDB');

    // Delete existing video modules
    await TrainingModule.deleteMany({ orderIndex: { $gte: 6 } });

    const videoModules = [
      {
        title: { en: 'Hand Washing Technique', hi: 'हाथ धोने की तकनीक' },
        description: { en: 'Proper handwashing technique demonstration - the #1 way to prevent infection' },
        category: 'safety',
        contentType: 'slides',
        estimatedMinutes: 5,
        pointsValue: 50,
        passingScore: 80,
        isRequired: true,
        orderIndex: 6,
        slides: [
          {
            title: { en: 'Proper Hand Washing Technique' },
            content: { en: 'Watch this video to learn the correct way to wash your hands to prevent the spread of germs.' },
            videoUrl: 'https://www.youtube.com/watch?v=3PmVJQUCm4E', // Simple handwashing tutorial
            bulletPoints: [
              { en: 'Wet hands with clean running water' },
              { en: 'Apply soap and lather for 20 seconds' },
              { en: 'Scrub all surfaces including backs, between fingers, under nails' },
              { en: 'Rinse thoroughly and dry with clean towel' }
            ],
            orderIndex: 1
          },
          {
            title: { en: 'When to Wash Your Hands' },
            content: { en: 'Hand hygiene is critical at these key times throughout your shift.' },
            bulletPoints: [
              { en: 'Before and after touching a client' },
              { en: 'Before preparing or eating food' },
              { en: 'After using the bathroom' },
              { en: 'After coughing, sneezing, or blowing nose' },
              { en: 'After touching potentially contaminated surfaces' }
            ],
            orderIndex: 2
          }
        ],
        quiz: [
          {
            question: { en: 'How long should you scrub your hands with soap?' },
            options: [
              { key: 'A', text: { en: '5 seconds' }, isCorrect: false },
              { key: 'B', text: { en: 'At least 20 seconds' }, isCorrect: true },
              { key: 'C', text: { en: '1 minute' }, isCorrect: false },
              { key: 'D', text: { en: '10 seconds' }, isCorrect: false }
            ],
            explanation: { en: 'Always scrub hands for at least 20 seconds with soap and water.' },
            orderIndex: 1
          }
        ]
      },
      {
        title: { en: 'Understanding Body Mechanics', hi: 'शरीर यांत्रिकी को समझना' },
        description: { en: 'Learn proper body mechanics to prevent injury while caring for clients' },
        category: 'safety',
        contentType: 'slides',
        estimatedMinutes: 8,
        pointsValue: 75,
        passingScore: 80,
        isRequired: false,
        orderIndex: 7,
        slides: [
          {
            title: { en: 'Safe Lifting Techniques' },
            content: { en: 'Proper body mechanics protect you from back injuries and muscle strain.' },
            videoUrl: 'https://www.youtube.com/watch?v=Fkcs8iH8k3s', // Body mechanics tutorial
            bulletPoints: [
              { en: 'Bend at the knees, not the waist' },
              { en: 'Keep your back straight' },
              { en: 'Hold objects close to your body' },
              { en: 'Use your leg muscles, not your back' },
              { en: 'Ask for help with heavy clients' }
            ],
            orderIndex: 1
          },
          {
            title: { en: 'Preventing Caregiver Injuries' },
            content: { en: 'Most caregiver injuries are preventable with proper techniques.' },
            bulletPoints: [
              { en: 'Never twist while lifting' },
              { en: 'Use transfer belts and equipment' },
              { en: 'Take breaks to stretch' },
              { en: 'Report pain or discomfort immediately' },
              { en: 'Get proper training before assisting clients' }
            ],
            orderIndex: 2
          }
        ],
        quiz: [
          {
            question: { en: 'What is the correct way to lift a heavy object?' },
            options: [
              { key: 'A', text: { en: 'Bend at the waist with straight legs' }, isCorrect: false },
              { key: 'B', text: { en: 'Bend at the knees and keep back straight' }, isCorrect: true },
              { key: 'C', text: { en: 'Twist while lifting' }, isCorrect: false },
              { key: 'D', text: { en: 'Use only your arms' }, isCorrect: false }
            ],
            explanation: { en: 'Always bend at the knees and use your leg muscles while keeping your back straight.' },
            orderIndex: 1
          }
        ]
      },
      {
        title: { en: 'Medication Safety Basics', hi: 'दवा सुरक्षा मूल बातें' },
        description: { en: 'Understanding medication safety and caregiver responsibilities' },
        category: 'safety',
        contentType: 'slides',
        estimatedMinutes: 10,
        pointsValue: 100,
        passingScore: 85,
        isRequired: true,
        orderIndex: 8,
        slides: [
          {
            title: { en: 'The 5 Rights of Medication' },
            content: { en: 'Always verify these 5 rights before assisting with medications.' },
            videoUrl: 'https://www.youtube.com/watch?v=DfZKnGmgKRk', // 5 rights of medication
            bulletPoints: [
              { en: 'Right client - verify identity' },
              { en: 'Right medication - check label' },
              { en: 'Right dose - verify amount' },
              { en: 'Right time - follow schedule' },
              { en: 'Right route - oral, topical, etc.' }
            ],
            orderIndex: 1
          },
          {
            title: { en: 'Medication Reminders vs Administration' },
            content: { en: 'Know your scope - caregivers can remind, not administer medications.' },
            bulletPoints: [
              { en: 'You can REMIND clients to take meds' },
              { en: 'You can OPEN containers if asked' },
              { en: 'You CANNOT pour medications' },
              { en: 'You CANNOT give injections' },
              { en: 'Document all medication activities' },
              { en: 'Report refusals immediately' }
            ],
            orderIndex: 2
          }
        ],
        quiz: [
          {
            question: { en: 'Can caregivers pour medications for clients?' },
            options: [
              { key: 'A', text: { en: 'Yes, always' }, isCorrect: false },
              { key: 'B', text: { en: 'No, caregivers can only remind' }, isCorrect: true },
              { key: 'C', text: { en: 'Yes, if family approves' }, isCorrect: false },
              { key: 'D', text: { en: 'Only on weekends' }, isCorrect: false }
            ],
            explanation: { en: 'Caregivers can remind but cannot administer medications. Only licensed personnel can pour/administer.' },
            orderIndex: 1
          }
        ]
      }
    ];

    for (const moduleData of videoModules) {
      const module = new TrainingModule(moduleData);
      await module.save();
      console.log(`✅ Created: ${moduleData.title.en}`);
    }

    console.log('\n🎉 Video training modules created successfully!');
    console.log(`📺 Total video modules: ${videoModules.length}`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding video modules:', error);
    process.exit(1);
  }
}

seedVideoModules();