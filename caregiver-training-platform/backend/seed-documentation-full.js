const mongoose = require('mongoose');
const TrainingModule = require('./src/models/TrainingModule');
require('dotenv').config();

async function seedDocumentationModule() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/caregiver_training');
    console.log('✅ Connected to MongoDB');

    // Delete existing Documentation Training module
    await TrainingModule.deleteOne({ 'title.en': 'Documentation Training' });
    console.log('🗑️  Removed old Documentation Training module');

    const documentationModule = new TrainingModule({
      title: { 
        en: 'Documentation Training',
        hi: 'दस्तावेज़ीकरण प्रशिक्षण'
      },
      description: { 
        en: 'Learn the importance of proper documentation and how to use AxisCare effectively'
      },
      category: 'documentation',
      contentType: 'slides',
      estimatedMinutes: 20,
      pointsValue: 150,
      passingScore: 80,
      isRequired: true,
      orderIndex: 2,
      slides: [
        {
          title: { en: 'Documentation Training' },
          content: { en: 'The golden rule of healthcare documentation.' },
          bulletPoints: [
            { en: '"If it was not documented, it was not done"' },
            { en: 'Documentation is your professional responsibility' },
            { en: 'Protects you, the client, and the agency' }
          ],
          orderIndex: 1
        },
        {
          title: { en: 'What is Documentation?' },
          content: { en: 'Documentation is the foundation of quality care delivery.' },
          bulletPoints: [
            { en: 'Written form of communication' },
            { en: 'Evidence of care, interactions, and outcomes' },
            { en: 'Records interventions and client responses' },
            { en: 'Supports present and future care needs' }
          ],
          orderIndex: 2
        },
        {
          title: { en: 'Documentation Portal' },
          content: { en: 'Home Health Care uses AxisCare for all documentation.' },
          bulletPoints: [
            { en: 'Home Health Care uses AxisCare' },
            { en: 'AxisCare is used for all caregiver notes and logs' },
            { en: 'Available on mobile app and web portal' },
            { en: 'Your primary tool for daily documentation' }
          ],
          orderIndex: 3
        },
        {
          title: { en: 'Why Documentation is Important' },
          content: { en: 'Proper documentation serves multiple critical purposes.' },
          bulletPoints: [
            { en: 'Communication among care team' },
            { en: 'Legal record of care provided' },
            { en: 'Education and planning for future care' },
            { en: 'Quality assurance and improvement' },
            { en: 'Care planning and coordination' },
            { en: 'Reimbursement support for services' }
          ],
          orderIndex: 4
        },
        {
          title: { en: 'Key Elements of Documentation' },
          content: { en: 'All documentation must meet these quality standards.' },
          bulletPoints: [
            { en: 'Clear and easy to understand' },
            { en: 'Truthful and accurate at all times' },
            { en: 'Complete with all required information' },
            { en: 'Timely entries - same day completion' },
            { en: 'Factual, not opinion-based' },
            { en: 'Neat and organized format' },
            { en: 'Respectful language always' }
          ],
          orderIndex: 5
        },
        {
          title: { en: 'Daily Caregiver Log - Basics' },
          content: { en: 'Document these essential items every shift.' },
          bulletPoints: [
            { en: 'Wake-up time' },
            { en: 'Morning routine and hygiene assistance' },
            { en: 'Overnight accidents or incidents' },
            { en: 'Meals and food intake throughout the day' },
            { en: 'Activities and mood observations' }
          ],
          orderIndex: 6
        },
        {
          title: { en: 'Daily Caregiver Log - Continued' },
          content: { en: 'Additional critical information to record.' },
          bulletPoints: [
            { en: 'Medication administration and any missed doses' },
            { en: 'Blood pressure readings if required' },
            { en: 'Naps and bedtime routine' },
            { en: 'Difficulties with daily activities' },
            { en: 'Falls or mobility changes' },
            { en: 'Emotional or behavioral changes observed' }
          ],
          orderIndex: 7
        },
        {
          title: { en: 'Closing the Daily Log' },
          content: { en: 'Complete your shift documentation with these final items.' },
          bulletPoints: [
            { en: 'Summary of the day and overall client status' },
            { en: 'Concerns or unusual events that occurred' },
            { en: 'Refusals (food, medications, care activities)' },
            { en: 'Family notifications made during shift' },
            { en: 'Overall client condition at end of shift' }
          ],
          orderIndex: 8
        },
        {
          title: { en: 'Using the AxisCare App' },
          content: { en: 'Follow these steps to document your shift in AxisCare.' },
          bulletPoints: [
            { en: 'Open AxisCare app on your mobile device' },
            { en: 'Log in with your assigned credentials' },
            { en: 'Answer required check-in questions' },
            { en: 'Select the client you are caring for' },
            { en: 'Click on Notes section' },
            { en: 'Enter your complete daily log with all details' }
          ],
          orderIndex: 9
        },
        {
          title: { en: 'Key Reminder' },
          content: { en: 'Remember the fundamental principle of healthcare documentation.' },
          bulletPoints: [
            { en: 'Documentation is a factual story of the client\'s day' },
            { en: 'In healthcare: If it is not documented, it was not done' },
            { en: 'Your notes are legal records that protect everyone' },
            { en: 'Complete, accurate, and timely documentation is required' },
            { en: 'When in doubt, document it and ask your supervisor' }
          ],
          orderIndex: 10
        }
      ],
      quiz: [
        {
          question: { en: 'What system does Home Health Care use for documentation?' },
          options: [
            { key: 'A', text: { en: 'Google Docs' }, isCorrect: false },
            { key: 'B', text: { en: 'AxisCare' }, isCorrect: true },
            { key: 'C', text: { en: 'Microsoft Word' }, isCorrect: false },
            { key: 'D', text: { en: 'Paper forms only' }, isCorrect: false }
          ],
          explanation: { en: 'AxisCare is the official system for all caregiver notes and logs.' },
          orderIndex: 1
        },
        {
          question: { en: 'What is the golden rule of healthcare documentation?' },
          options: [
            { key: 'A', text: { en: 'Document when you have time' }, isCorrect: false },
            { key: 'B', text: { en: 'If it was not documented, it was not done' }, isCorrect: true },
            { key: 'C', text: { en: 'Only document problems' }, isCorrect: false },
            { key: 'D', text: { en: 'Documentation is optional' }, isCorrect: false }
          ],
          explanation: { en: 'In healthcare, if care is not documented, there is no proof it happened.' },
          orderIndex: 2
        },
        {
          question: { en: 'Should documentation be based on facts or opinions?' },
          options: [
            { key: 'A', text: { en: 'Opinions are fine' }, isCorrect: false },
            { key: 'B', text: { en: 'Always factual, never opinion-based' }, isCorrect: true },
            { key: 'C', text: { en: 'Mix of both' }, isCorrect: false },
            { key: 'D', text: { en: 'Whatever you think' }, isCorrect: false }
          ],
          explanation: { en: 'Documentation must always be factual and objective, never based on personal opinions.' },
          orderIndex: 3
        },
        {
          question: { en: 'When should you complete your daily documentation?' },
          options: [
            { key: 'A', text: { en: 'Within a week' }, isCorrect: false },
            { key: 'B', text: { en: 'Same day, in a timely manner' }, isCorrect: true },
            { key: 'C', text: { en: 'Whenever you remember' }, isCorrect: false },
            { key: 'D', text: { en: 'Only at the end of the week' }, isCorrect: false }
          ],
          explanation: { en: 'Documentation must be completed the same day for accuracy and timeliness.' },
          orderIndex: 4
        },
        {
          question: { en: 'What should you document about meals?' },
          options: [
            { key: 'A', text: { en: 'Nothing needed' }, isCorrect: false },
            { key: 'B', text: { en: 'Food intake and any refusals' }, isCorrect: true },
            { key: 'C', text: { en: 'Only if they ate nothing' }, isCorrect: false },
            { key: 'D', text: { en: 'Just write "ate well"' }, isCorrect: false }
          ],
          explanation: { en: 'Document what and how much the client ate, plus any food refusals.' },
          orderIndex: 5
        },
        {
          question: { en: 'Should you document medication refusals?' },
          options: [
            { key: 'A', text: { en: 'No, just skip it' }, isCorrect: false },
            { key: 'B', text: { en: 'Yes, and notify family/supervisor immediately' }, isCorrect: true },
            { key: 'C', text: { en: 'Only if it happens twice' }, isCorrect: false },
            { key: 'D', text: { en: 'Document but don\'t tell anyone' }, isCorrect: false }
          ],
          explanation: { en: 'All medication refusals must be documented and reported immediately.' },
          orderIndex: 6
        },
        {
          question: { en: 'What should you include when documenting a fall?' },
          options: [
            { key: 'A', text: { en: 'Just write "client fell"' }, isCorrect: false },
            { key: 'B', text: { en: 'Time, location, circumstances, injuries, actions taken' }, isCorrect: true },
            { key: 'C', text: { en: 'Don\'t document falls' }, isCorrect: false },
            { key: 'D', text: { en: 'Only if there was an injury' }, isCorrect: false }
          ],
          explanation: { en: 'Falls require complete documentation including all circumstances and immediate response.' },
          orderIndex: 7
        },
        {
          question: { en: 'Which of these is an example of factual documentation?' },
          options: [
            { key: 'A', text: { en: '"Client is lazy today"' }, isCorrect: false },
            { key: 'B', text: { en: '"Client rested in bed from 2-4pm"' }, isCorrect: true },
            { key: 'C', text: { en: '"Client seems unhappy"' }, isCorrect: false },
            { key: 'D', text: { en: '"Client is difficult"' }, isCorrect: false }
          ],
          explanation: { en: 'Factual documentation states observable facts, not interpretations or judgments.' },
          orderIndex: 8
        },
        {
          question: { en: 'What should you do if you make a documentation error?' },
          options: [
            { key: 'A', text: { en: 'Erase it completely' }, isCorrect: false },
            { key: 'B', text: { en: 'Cross out with single line, write correction, initial it' }, isCorrect: true },
            { key: 'C', text: { en: 'Use white-out' }, isCorrect: false },
            { key: 'D', text: { en: 'Start a new form' }, isCorrect: false }
          ],
          explanation: { en: 'Never erase errors - correct them properly with single line, correction, and initials.' },
          orderIndex: 9
        },
        {
          question: { en: 'Why is timely documentation important?' },
          options: [
            { key: 'A', text: { en: 'It\'s not important' }, isCorrect: false },
            { key: 'B', text: { en: 'Ensures accuracy and supports immediate care decisions' }, isCorrect: true },
            { key: 'C', text: { en: 'Only for billing purposes' }, isCorrect: false },
            { key: 'D', text: { en: 'Just a company rule' }, isCorrect: false }
          ],
          explanation: { en: 'Timely documentation ensures accuracy and allows the care team to make informed decisions.' },
          orderIndex: 10
        }
      ]
    });

    await documentationModule.save();
    console.log('✅ Documentation Training module created with 10 slides and 10 quiz questions!');
    console.log('Module ID:', documentationModule._id);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seedDocumentationModule();