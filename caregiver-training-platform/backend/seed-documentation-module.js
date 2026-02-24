const mongoose = require('mongoose');
const TrainingModule = require('./src/models/TrainingModule');
require('dotenv').config();

async function seedDocumentationModule() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/caregiver_training');
    console.log('✅ Connected to MongoDB');

    // Delete existing documentation module if any
    await TrainingModule.deleteMany({ category: 'documentation' });

    const documentationModule = new TrainingModule({
      title: {
        en: 'Documentation Training',
        hi: 'दस्तावेज़ीकरण प्रशिक्षण'
      },
      description: {
        en: 'Learn the importance of proper documentation and how to use AxisCare effectively',
        hi: 'उचित दस्तावेज़ीकरण के महत्व और AxisCare का प्रभावी ढंग से उपयोग करना सीखें'
      },
      category: 'documentation',
      contentType: 'slides',
      estimatedMinutes: 15,
      pointsValue: 100,
      passingScore: 80,
      isRequired: true,
      isActive: true,
      orderIndex: 1,
      slides: [
        {
          title: { en: 'What is Documentation?' },
          content: { en: 'Documentation is the foundation of quality care delivery and communication.' },
          bulletPoints: [
            { en: 'Written form of communication' },
            { en: 'Evidence of care, interactions, and outcomes' },
            { en: 'Records interventions and client responses' },
            { en: 'Supports present and future care needs' }
          ],
          orderIndex: 1
        },
        {
          title: { en: 'Documentation Portal' },
          content: { en: 'Home Health Care uses AxisCare for all documentation needs.' },
          bulletPoints: [
            { en: 'AxisCare is our official documentation system' },
            { en: 'Used for all caregiver notes and logs' },
            { en: 'Accessible via mobile app and web portal' }
          ],
          orderIndex: 2
        },
        {
          title: { en: 'Why Documentation is Important' },
          content: { en: 'Proper documentation protects both the client and the caregiver.' },
          bulletPoints: [
            { en: 'Communication among care team' },
            { en: 'Legal record of care provided' },
            { en: 'Education and planning for future care' },
            { en: 'Quality assurance and improvement' },
            { en: 'Care planning and coordination' },
            { en: 'Reimbursement support' }
          ],
          orderIndex: 3
        },
        {
          title: { en: 'Key Elements of Documentation' },
          content: { en: 'All documentation must meet these quality standards:' },
          bulletPoints: [
            { en: 'Clear and easy to understand' },
            { en: 'Truthful and accurate' },
            { en: 'Complete with all required information' },
            { en: 'Timely entries (same day)' },
            { en: 'Factual, not opinion-based' },
            { en: 'Neat and organized' },
            { en: 'Respectful language' }
          ],
          orderIndex: 4
        },
        {
          title: { en: 'Daily Caregiver Log – Basics' },
          content: { en: 'These items should be documented every shift:' },
          bulletPoints: [
            { en: 'Wake-up time' },
            { en: 'Morning routine and hygiene' },
            { en: 'Overnight accidents or incidents' },
            { en: 'Meals and food intake' },
            { en: 'Activities and mood throughout the day' }
          ],
          orderIndex: 5
        },
        {
          title: { en: 'Daily Caregiver Log – Continued' },
          content: { en: 'Additional critical information to document:' },
          bulletPoints: [
            { en: 'Medication administration and any missed doses' },
            { en: 'Blood pressure readings if required' },
            { en: 'Naps and bedtime routine' },
            { en: 'Difficulties with daily activities' },
            { en: 'Falls or mobility changes' },
            { en: 'Emotional or behavioral changes' }
          ],
          orderIndex: 6
        },
        {
          title: { en: 'Closing the Daily Log' },
          content: { en: 'End each shift with a complete summary:' },
          bulletPoints: [
            { en: 'Summary of the day' },
            { en: 'Concerns or unusual events' },
            { en: 'Refusals (food, medications, care)' },
            { en: 'Family notifications made' },
            { en: 'Overall client condition' }
          ],
          orderIndex: 7
        },
        {
          title: { en: 'Using the AxisCare App' },
          content: { en: 'Follow these steps to document your shift:' },
          bulletPoints: [
            { en: 'Open AxisCare app on your device' },
            { en: 'Log in with your credentials' },
            { en: 'Answer required check-in questions' },
            { en: 'Select the client you are caring for' },
            { en: 'Click on Notes section' },
            { en: 'Enter your daily log with complete details' }
          ],
          orderIndex: 8
        },
        {
          title: { en: 'Key Reminder' },
          content: { en: 'The golden rule of healthcare documentation:' },
          bulletPoints: [
            { en: 'Documentation is a factual story of the client\'s day' },
            { en: 'In healthcare: If it is not documented, it was not done' },
            { en: 'Your notes protect you, the client, and the agency' },
            { en: 'When in doubt, document it' }
          ],
          orderIndex: 9
        }
      ],
      quiz: [
        {
          question: { en: 'What system does Home Health Care use for documentation?' },
          options: [
            { key: 'A', text: { en: 'Google Docs' }, isCorrect: false },
            { key: 'B', text: { en: 'AxisCare' }, isCorrect: true },
            { key: 'C', text: { en: 'Email' }, isCorrect: false },
            { key: 'D', text: { en: 'Paper notes' }, isCorrect: false }
          ],
          explanation: { en: 'AxisCare is the official documentation system used for all caregiver notes and logs.' },
          orderIndex: 1
        },
        {
          question: { en: 'What is the golden rule of healthcare documentation?' },
          options: [
            { key: 'A', text: { en: 'Document only important events' }, isCorrect: false },
            { key: 'B', text: { en: 'If it was not documented, it was not done' }, isCorrect: true },
            { key: 'C', text: { en: 'Documentation is optional' }, isCorrect: false },
            { key: 'D', text: { en: 'Only nurses need to document' }, isCorrect: false }
          ],
          explanation: { en: 'In healthcare, if something is not documented, there is no proof it was done. Documentation is essential.' },
          orderIndex: 2
        },
        {
          question: { en: 'Which of these should NOT be included in documentation?' },
          options: [
            { key: 'A', text: { en: 'Factual observations' }, isCorrect: false },
            { key: 'B', text: { en: 'Client\'s vital signs' }, isCorrect: false },
            { key: 'C', text: { en: 'Your personal opinions about the client' }, isCorrect: true },
            { key: 'D', text: { en: 'Client\'s medication refusals' }, isCorrect: false }
          ],
          explanation: { en: 'Documentation should be factual and objective, not based on personal opinions or judgments.' },
          orderIndex: 3
        },
        {
          question: { en: 'When should you complete your daily log?' },
          options: [
            { key: 'A', text: { en: 'Within 1 week' }, isCorrect: false },
            { key: 'B', text: { en: 'When you remember' }, isCorrect: false },
            { key: 'C', text: { en: 'The same day, in a timely manner' }, isCorrect: true },
            { key: 'D', text: { en: 'Only if something unusual happens' }, isCorrect: false }
          ],
          explanation: { en: 'Daily logs must be completed the same day to ensure accuracy and timeliness of information.' },
          orderIndex: 4
        },
        {
          question: { en: 'What should you do if a client refuses medication?' },
          options: [
            { key: 'A', text: { en: 'Force them to take it' }, isCorrect: false },
            { key: 'B', text: { en: 'Document the refusal and notify family/supervisor' }, isCorrect: true },
            { key: 'C', text: { en: 'Ignore it and document that they took it' }, isCorrect: false },
            { key: 'D', text: { en: 'Give them double dose next time' }, isCorrect: false }
          ],
          explanation: { en: 'All refusals must be documented immediately and the appropriate people must be notified.' },
          orderIndex: 5
        }
      ]
    });

    await documentationModule.save();
    console.log('✅ Documentation training module created successfully!');
    console.log('Module ID:', documentationModule._id);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding module:', error);
    process.exit(1);
  }
}

seedDocumentationModule();