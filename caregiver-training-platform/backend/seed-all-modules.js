const mongoose = require('mongoose');
const TrainingModule = require('./src/models/TrainingModule');
require('dotenv').config();

async function seedAllModules() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await TrainingModule.deleteMany({});
    console.log('🗑️  Cleared existing modules');

    const modules = [
      // Module 1: Welcome
      {
        title: { en: 'Welcome to Care Home Health' },
        description: { en: 'Introduction to our company, mission, and what it means to be a caregiver' },
        category: 'onboarding',
        contentType: 'slides',
        estimatedMinutes: 10,
        pointsValue: 50,
        passingScore: 70,
        isRequired: false,
        isActive: true,
        orderIndex: 1,
        slides: [],
        quiz: []
      },

      // Module 2: Documentation
      {
        title: { en: 'Documentation & AxisCare' },
        description: { en: 'Learn the importance of proper documentation and how to use AxisCare effectively' },
        category: 'documentation',
        contentType: 'slides',
        estimatedMinutes: 15,
        pointsValue: 100,
        passingScore: 80,
        isRequired: true,
        isActive: true,
        orderIndex: 2,
        slides: [],
        quiz: []
      },

      // Module 3: Communication/Cultural
      {
        title: { en: 'Communication Skills' },
        description: { en: 'Understanding U.S. family expectations and professional caregiving standards' },
        category: 'communication',
        contentType: 'slides',
        estimatedMinutes: 18,
        pointsValue: 100,
        passingScore: 80,
        isRequired: true,
        isActive: true,
        orderIndex: 3,
        slides: [],
        quiz: []
      },

      // Module 4: Safety/Elder Care
      {
        title: { en: 'Safety & Infection Control' },
        description: { en: 'Non-clinical care for safety, comfort, and dignity of elderly patients' },
        category: 'safety',
        contentType: 'slides',
        estimatedMinutes: 20,
        pointsValue: 150,
        passingScore: 85,
        isRequired: true,
        isActive: true,
        orderIndex: 4,
        slides: [],
        quiz: []
      },

      // Module 5: Dementia
      {
        title: { en: 'Caring for Clients with Dementia' },
        description: { en: 'Understanding dementia and how to provide compassionate, effective care' },
        category: 'scenarios',
        contentType: 'slides',
        estimatedMinutes: 18,
        pointsValue: 125,
        passingScore: 80,
        isRequired: true,
        isActive: true,
        orderIndex: 5,
        slides: [],
        quiz: []
      },

      // Module 6: Hand Washing
      {
        title: { en: 'Hand Washing Technique' },
        description: { en: 'Proper handwashing technique demonstration - the #1 way to prevent infection' },
        category: 'safety',
        contentType: 'video',
        estimatedMinutes: 10,
        pointsValue: 50,
        passingScore: 80,
        isRequired: true,
        isActive: true,
        orderIndex: 6,
        slides: [],
        quiz: []
      },

      // Module 7: Body Mechanics
      {
        title: { en: 'Understanding Body Mechanics' },
        description: { en: 'Learn proper body mechanics to prevent injury while caring for clients' },
        category: 'safety',
        contentType: 'slides',
        estimatedMinutes: 15,
        pointsValue: 100,
        passingScore: 80,
        isRequired: true,
        isActive: true,
        orderIndex: 7,
        slides: [],
        quiz: []
      },

      // Module 8: Medication Safety
      {
        title: { en: 'Medication Safety Basics' },
        description: { en: 'Understanding medication safety and caregiver responsibilities' },
        category: 'safety',
        contentType: 'slides',
        estimatedMinutes: 12,
        pointsValue: 100,
        passingScore: 80,
        isRequired: true,
        isActive: true,
        orderIndex: 8,
        slides: [],
        quiz: []
      }
    ];

    for (const moduleData of modules) {
      const module = new TrainingModule(moduleData);
      await module.save();
      console.log(`✅ Created: ${moduleData.title.en}`);
    }

    console.log('\n🎉 All training modules created successfully!');
    console.log(`📚 Total modules: ${modules.length}`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seedAllModules();