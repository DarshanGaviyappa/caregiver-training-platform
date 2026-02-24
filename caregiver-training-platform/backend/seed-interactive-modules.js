const mongoose = require('mongoose');
const TrainingModule = require('./src/models/TrainingModule');
require('dotenv').config();

async function seedInteractiveModules() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/caregiver_training');
    console.log('✅ Connected to MongoDB');

    // Delete modules with orderIndex >= 5 (the interactive ones)
    await TrainingModule.deleteMany({ orderIndex: { $gte: 5 } });
    console.log('🗑️  Cleared existing interactive modules');

    const interactiveModules = [
      // Module 5: Caring for Clients with Dementia
      {
        title: { en: 'Caring for Clients with Dementia', hi: 'मनोभ्रंश वाले ग्राहकों की देखभाल' },
        description: { en: 'Understanding dementia and how to provide compassionate, effective care' },
        category: 'scenarios',
        contentType: 'slides',
        estimatedMinutes: 25,
        pointsValue: 150,
        passingScore: 80,
        isRequired: true,
        orderIndex: 5,
        slides: [
          {
            title: { en: 'Understanding Dementia' },
            content: { en: 'Dementia is a progressive condition affecting memory, thinking, and behavior. Learn how to provide compassionate care.' },
            videoUrl: 'https://www.youtube.com/watch?v=8NXfD77R5t8',
            bulletPoints: [
              { en: 'Dementia is not a normal part of aging' },
              { en: 'Alzheimer\'s disease is the most common type' },
              { en: 'Each person experiences dementia differently' },
              { en: 'Symptoms progress over time' },
              { en: 'Communication and behavior changes are common' }
            ],
            orderIndex: 1
          },
          {
            title: { en: 'Effective Communication Strategies' },
            content: { en: 'Special techniques help you connect with clients who have dementia.' },
            bulletPoints: [
              { en: 'Use simple, short sentences' },
              { en: 'Speak slowly and clearly' },
              { en: 'Make eye contact and use their name' },
              { en: 'Give one instruction at a time' },
              { en: 'Be patient - allow extra time for responses' },
              { en: 'Use visual cues and gestures' },
              { en: 'Avoid arguing or correcting them' }
            ],
            orderIndex: 2
          },
          {
            title: { en: 'Managing Challenging Behaviors' },
            content: { en: 'Learn how to respond when behaviors become difficult.' },
            bulletPoints: [
              { en: 'Stay calm - your mood affects theirs' },
              { en: 'Look for triggers: pain, hunger, fear, confusion' },
              { en: 'Redirect attention to something pleasant' },
              { en: 'Provide reassurance and comfort' },
              { en: 'Never take behavior personally' },
              { en: 'Maintain a safe environment' },
              { en: 'Document and report concerning behaviors immediately' }
            ],
            orderIndex: 3
          }
        ],
        quiz: [
          {
            question: { en: 'What is dementia?' },
            options: [
              { key: 'A', text: { en: 'A normal part of aging' }, isCorrect: false },
              { key: 'B', text: { en: 'A progressive condition affecting memory and thinking' }, isCorrect: true },
              { key: 'C', text: { en: 'A temporary condition' }, isCorrect: false },
              { key: 'D', text: { en: 'Only affects elderly people' }, isCorrect: false }
            ],
            explanation: { en: 'Dementia is a progressive condition, not a normal part of aging.' },
            orderIndex: 1
          },
          {
            question: { en: 'What is the most common type of dementia?' },
            options: [
              { key: 'A', text: { en: 'Vascular dementia' }, isCorrect: false },
              { key: 'B', text: { en: 'Alzheimer\'s disease' }, isCorrect: true },
              { key: 'C', text: { en: 'Lewy body dementia' }, isCorrect: false },
              { key: 'D', text: { en: 'Frontotemporal dementia' }, isCorrect: false }
            ],
            explanation: { en: 'Alzheimer\'s disease accounts for 60-80% of dementia cases.' },
            orderIndex: 2
          },
          {
            question: { en: 'How should you communicate with a dementia client?' },
            options: [
              { key: 'A', text: { en: 'Use complex sentences' }, isCorrect: false },
              { key: 'B', text: { en: 'Use simple, short sentences and speak slowly' }, isCorrect: true },
              { key: 'C', text: { en: 'Speak very quickly' }, isCorrect: false },
              { key: 'D', text: { en: 'Avoid eye contact' }, isCorrect: false }
            ],
            explanation: { en: 'Simple language and slow pace help dementia clients understand better.' },
            orderIndex: 3
          },
          {
            question: { en: 'What should you do if a dementia client becomes agitated?' },
            options: [
              { key: 'A', text: { en: 'Argue with them' }, isCorrect: false },
              { key: 'B', text: { en: 'Stay calm and redirect their attention' }, isCorrect: true },
              { key: 'C', text: { en: 'Leave immediately' }, isCorrect: false },
              { key: 'D', text: { en: 'Raise your voice' }, isCorrect: false }
            ],
            explanation: { en: 'Staying calm and redirecting helps de-escalate agitation.' },
            orderIndex: 4
          },
          {
            question: { en: 'Should you correct a dementia client when they say something incorrect?' },
            options: [
              { key: 'A', text: { en: 'Yes, always correct them' }, isCorrect: false },
              { key: 'B', text: { en: 'No, avoid arguing or correcting' }, isCorrect: true },
              { key: 'C', text: { en: 'Only correct them loudly' }, isCorrect: false },
              { key: 'D', text: { en: 'Ignore them completely' }, isCorrect: false }
            ],
            explanation: { en: 'Arguing or correcting can cause distress. Go along with their reality when safe.' },
            orderIndex: 5
          },
          {
            question: { en: 'What might trigger challenging behaviors in dementia clients?' },
            options: [
              { key: 'A', text: { en: 'Pain, hunger, or fear' }, isCorrect: true },
              { key: 'B', text: { en: 'Too much sleep' }, isCorrect: false },
              { key: 'C', text: { en: 'Being too happy' }, isCorrect: false },
              { key: 'D', text: { en: 'Eating too much' }, isCorrect: false }
            ],
            explanation: { en: 'Physical discomfort and emotional distress are common triggers.' },
            orderIndex: 6
          },
          {
            question: { en: 'How should you give instructions to a dementia client?' },
            options: [
              { key: 'A', text: { en: 'Give multiple instructions at once' }, isCorrect: false },
              { key: 'B', text: { en: 'Give one instruction at a time' }, isCorrect: true },
              { key: 'C', text: { en: 'Don\'t give any instructions' }, isCorrect: false },
              { key: 'D', text: { en: 'Shout the instructions' }, isCorrect: false }
            ],
            explanation: { en: 'One instruction at a time prevents confusion and overwhelm.' },
            orderIndex: 7
          },
          {
            question: { en: 'What should you do if behavior concerns you?' },
            options: [
              { key: 'A', text: { en: 'Handle it yourself' }, isCorrect: false },
              { key: 'B', text: { en: 'Document and report to supervisor' }, isCorrect: true },
              { key: 'C', text: { en: 'Ignore it' }, isCorrect: false },
              { key: 'D', text: { en: 'Tell the family only' }, isCorrect: false }
            ],
            explanation: { en: 'Always document and report concerning behaviors to your supervisor.' },
            orderIndex: 8
          },
          {
            question: { en: 'Should you take challenging behaviors personally?' },
            options: [
              { key: 'A', text: { en: 'Yes, they are directed at you' }, isCorrect: false },
              { key: 'B', text: { en: 'No, behaviors are symptoms of the disease' }, isCorrect: true },
              { key: 'C', text: { en: 'Sometimes' }, isCorrect: false },
              { key: 'D', text: { en: 'Only if they are mean' }, isCorrect: false }
            ],
            explanation: { en: 'Behaviors are symptoms of dementia, not personal attacks.' },
            orderIndex: 9
          },
          {
            question: { en: 'What is the best way to redirect an agitated dementia client?' },
            options: [
              { key: 'A', text: { en: 'Force them to calm down' }, isCorrect: false },
              { key: 'B', text: { en: 'Gently guide them to a pleasant activity or topic' }, isCorrect: true },
              { key: 'C', text: { en: 'Lock them in their room' }, isCorrect: false },
              { key: 'D', text: { en: 'Call 911 immediately' }, isCorrect: false }
            ],
            explanation: { en: 'Gentle redirection to pleasant activities is most effective.' },
            orderIndex: 10
          }
        ]
      },

      // Module 6: Hand Washing Technique
      {
        title: { en: 'Hand Washing Technique', hi: 'हाथ धोने की तकनीक' },
        description: { en: 'Proper handwashing technique demonstration - the #1 way to prevent infection' },
        category: 'safety',
        contentType: 'slides',
        estimatedMinutes: 10,
        pointsValue: 100,
        passingScore: 80,
        isRequired: true,
        orderIndex: 6,
        slides: [
          {
            title: { en: 'Why Hand Hygiene Matters' },
            content: { en: 'Hand hygiene is the single most important way to prevent the spread of infections.' },
            videoUrl: 'https://www.youtube.com/watch?v=3PmVJQUCm4E',
            bulletPoints: [
              { en: 'Prevents infection transmission' },
              { en: 'Protects you and your clients' },
              { en: 'Required before and after client contact' },
              { en: 'Critical for food preparation' },
              { en: 'Essential after bathroom use' }
            ],
            orderIndex: 1
          },
          {
            title: { en: 'Proper Hand Washing Steps' },
            content: { en: 'Follow these steps for effective hand washing.' },
            bulletPoints: [
              { en: 'Wet hands with clean running water' },
              { en: 'Apply soap and lather for 20 seconds' },
              { en: 'Scrub backs of hands, between fingers, under nails' },
              { en: 'Rinse thoroughly under running water' },
              { en: 'Dry with clean towel or air dry' }
            ],
            orderIndex: 2
          }
        ],
        quiz: [
          {
            question: { en: 'How long should you wash your hands?' },
            options: [
              { key: 'A', text: { en: '5 seconds' }, isCorrect: false },
              { key: 'B', text: { en: 'At least 20 seconds' }, isCorrect: true },
              { key: 'C', text: { en: '1 minute' }, isCorrect: false },
              { key: 'D', text: { en: '10 seconds' }, isCorrect: false }
            ],
            explanation: { en: 'Wash hands for at least 20 seconds - about the time to sing Happy Birthday twice.' },
            orderIndex: 1
          },
          {
            question: { en: 'When should you wash your hands?' },
            options: [
              { key: 'A', text: { en: 'Only when visibly dirty' }, isCorrect: false },
              { key: 'B', text: { en: 'Before and after client contact' }, isCorrect: true },
              { key: 'C', text: { en: 'Once per shift' }, isCorrect: false },
              { key: 'D', text: { en: 'Only before eating' }, isCorrect: false }
            ],
            explanation: { en: 'Always wash hands before and after touching a client, even with gloves.' },
            orderIndex: 2
          },
          {
            question: { en: 'What should you use to dry your hands?' },
            options: [
              { key: 'A', text: { en: 'Your clothing' }, isCorrect: false },
              { key: 'B', text: { en: 'Clean towel or air dry' }, isCorrect: true },
              { key: 'C', text: { en: 'Used towel' }, isCorrect: false },
              { key: 'D', text: { en: 'Don\'t dry them' }, isCorrect: false }
            ],
            explanation: { en: 'Always use a clean towel or allow hands to air dry completely.' },
            orderIndex: 3
          },
          {
            question: { en: 'Which areas are most commonly missed during hand washing?' },
            options: [
              { key: 'A', text: { en: 'Palms' }, isCorrect: false },
              { key: 'B', text: { en: 'Between fingers and under nails' }, isCorrect: true },
              { key: 'C', text: { en: 'Wrists' }, isCorrect: false },
              { key: 'D', text: { en: 'Thumbs' }, isCorrect: false }
            ],
            explanation: { en: 'Between fingers and under nails are commonly missed - scrub these areas well.' },
            orderIndex: 4
          },
          {
            question: { en: 'Can hand sanitizer replace hand washing?' },
            options: [
              { key: 'A', text: { en: 'Yes, always' }, isCorrect: false },
              { key: 'B', text: { en: 'No, wash with soap and water when possible' }, isCorrect: true },
              { key: 'C', text: { en: 'Yes, it\'s better than soap' }, isCorrect: false },
              { key: 'D', text: { en: 'They are exactly the same' }, isCorrect: false }
            ],
            explanation: { en: 'Hand sanitizer is useful when soap unavailable, but washing is preferred.' },
            orderIndex: 5
          },
          {
            question: { en: 'When should you wash hands after using gloves?' },
            options: [
              { key: 'A', text: { en: 'Never, gloves protect you' }, isCorrect: false },
              { key: 'B', text: { en: 'Immediately after removing gloves' }, isCorrect: true },
              { key: 'C', text: { en: 'Only if gloves tear' }, isCorrect: false },
              { key: 'D', text: { en: 'An hour later' }, isCorrect: false }
            ],
            explanation: { en: 'Always wash hands immediately after removing gloves - they can have microscopic tears.' },
            orderIndex: 6
          },
          {
            question: { en: 'What temperature water should you use?' },
            options: [
              { key: 'A', text: { en: 'Very hot water' }, isCorrect: false },
              { key: 'B', text: { en: 'Warm or lukewarm water' }, isCorrect: true },
              { key: 'C', text: { en: 'Ice cold water' }, isCorrect: false },
              { key: 'D', text: { en: 'Temperature doesn\'t matter' }, isCorrect: false }
            ],
            explanation: { en: 'Warm or lukewarm water is effective and comfortable for thorough washing.' },
            orderIndex: 7
          },
          {
            question: { en: 'Should you wash hands before putting on gloves?' },
            options: [
              { key: 'A', text: { en: 'No, gloves will protect you' }, isCorrect: false },
              { key: 'B', text: { en: 'Yes, always wash before gloving' }, isCorrect: true },
              { key: 'C', text: { en: 'Only sometimes' }, isCorrect: false },
              { key: 'D', text: { en: 'Never necessary' }, isCorrect: false }
            ],
            explanation: { en: 'Always wash hands before putting on gloves to prevent contamination.' },
            orderIndex: 8
          },
          {
            question: { en: 'What should you do if you sneeze while providing care?' },
            options: [
              { key: 'A', text: { en: 'Continue working' }, isCorrect: false },
              { key: 'B', text: { en: 'Wash hands immediately' }, isCorrect: true },
              { key: 'C', text: { en: 'Just use hand sanitizer' }, isCorrect: false },
              { key: 'D', text: { en: 'Wipe hands on your clothes' }, isCorrect: false }
            ],
            explanation: { en: 'Always wash hands after coughing, sneezing, or blowing your nose.' },
            orderIndex: 9
          },
          {
            question: { en: 'Why is hand washing more effective than hand sanitizer alone?' },
            options: [
              { key: 'A', text: { en: 'It\'s not more effective' }, isCorrect: false },
              { key: 'B', text: { en: 'Soap and water physically removes germs and dirt' }, isCorrect: true },
              { key: 'C', text: { en: 'It feels better' }, isCorrect: false },
              { key: 'D', text: { en: 'It\'s faster' }, isCorrect: false }
            ],
            explanation: { en: 'Soap and water physically removes germs, dirt, and chemicals that sanitizer cannot.' },
            orderIndex: 10
          }
        ]
      },

      // Module 7: Understanding Body Mechanics
      {
        title: { en: 'Understanding Body Mechanics', hi: 'शरीर यांत्रिकी को समझना' },
        description: { en: 'Learn proper body mechanics to prevent injury while caring for clients' },
        category: 'safety',
        contentType: 'slides',
        estimatedMinutes: 15,
        pointsValue: 125,
        passingScore: 80,
        isRequired: true,
        orderIndex: 7,
        slides: [
          {
            title: { en: 'Why Body Mechanics Matter' },
            content: { en: 'Proper body mechanics protect you from back injuries and muscle strain.' },
            videoUrl: 'https://www.youtube.com/watch?v=Fkcs8iH8k3s',
            bulletPoints: [
              { en: 'Back injuries are common in caregiving' },
              { en: 'Most injuries are preventable' },
              { en: 'Proper technique protects your health' },
              { en: 'Allows you to provide care long-term' },
              { en: 'Keeps both you and client safe' }
            ],
            orderIndex: 1
          },
          {
            title: { en: 'Safe Lifting Principles' },
            content: { en: 'Follow these principles every time you lift or move a client.' },
            bulletPoints: [
              { en: 'Bend at the knees, not the waist' },
              { en: 'Keep your back straight' },
              { en: 'Hold objects close to your body' },
              { en: 'Use your leg muscles, not your back' },
              { en: 'Never twist while lifting' },
              { en: 'Ask for help with heavy clients' },
              { en: 'Use transfer belts and equipment' }
            ],
            orderIndex: 2
          }
        ],
        quiz: [
          {
            question: { en: 'What is the correct way to lift a heavy object?' },
            options: [
              { key: 'A', text: { en: 'Bend at waist with straight legs' }, isCorrect: false },
              { key: 'B', text: { en: 'Bend at knees and keep back straight' }, isCorrect: true },
              { key: 'C', text: { en: 'Twist while lifting' }, isCorrect: false },
              { key: 'D', text: { en: 'Use only your arms' }, isCorrect: false }
            ],
            explanation: { en: 'Always bend at knees and use leg muscles while keeping back straight.' },
            orderIndex: 1
          },
          {
            question: { en: 'Where should you hold objects when lifting?' },
            options: [
              { key: 'A', text: { en: 'Far from your body' }, isCorrect: false },
              { key: 'B', text: { en: 'Close to your body' }, isCorrect: true },
              { key: 'C', text: { en: 'Above your head' }, isCorrect: false },
              { key: 'D', text: { en: 'Below your knees' }, isCorrect: false }
            ],
            explanation: { en: 'Keep objects close to your body to reduce strain on your back.' },
            orderIndex: 2
          },
          {
            question: { en: 'Should you twist your back while lifting?' },
            options: [
              { key: 'A', text: { en: 'Yes, it\'s efficient' }, isCorrect: false },
              { key: 'B', text: { en: 'No, never twist while lifting' }, isCorrect: true },
              { key: 'C', text: { en: 'Only for light objects' }, isCorrect: false },
              { key: 'D', text: { en: 'Only when necessary' }, isCorrect: false }
            ],
            explanation: { en: 'Never twist while lifting - it can cause serious back injury.' },
            orderIndex: 3
          },
          {
            question: { en: 'Which muscles should you use when lifting?' },
            options: [
              { key: 'A', text: { en: 'Back muscles' }, isCorrect: false },
              { key: 'B', text: { en: 'Leg muscles' }, isCorrect: true },
              { key: 'C', text: { en: 'Arm muscles only' }, isCorrect: false },
              { key: 'D', text: { en: 'Shoulder muscles' }, isCorrect: false }
            ],
            explanation: { en: 'Your leg muscles are strongest - use them for lifting.' },
            orderIndex: 4
          },
          {
            question: { en: 'When should you ask for help when transferring a client?' },
            options: [
              { key: 'A', text: { en: 'Never, do it yourself' }, isCorrect: false },
              { key: 'B', text: { en: 'When client is too heavy or unstable' }, isCorrect: true },
              { key: 'C', text: { en: 'Only in emergencies' }, isCorrect: false },
              { key: 'D', text: { en: 'Only on weekends' }, isCorrect: false }
            ],
            explanation: { en: 'Always ask for help if client is too heavy or unstable - prevents injury.' },
            orderIndex: 5
          },
          {
            question: { en: 'What should you use for safer client transfers?' },
            options: [
              { key: 'A', text: { en: 'Just your hands' }, isCorrect: false },
              { key: 'B', text: { en: 'Transfer belt and proper equipment' }, isCorrect: true },
              { key: 'C', text: { en: 'Bedsheets' }, isCorrect: false },
              { key: 'D', text: { en: 'Nothing needed' }, isCorrect: false }
            ],
            explanation: { en: 'Transfer belts and proper equipment make transfers safer for everyone.' },
            orderIndex: 6
          },
          {
            question: { en: 'What is the main cause of caregiver back injuries?' },
            options: [
              { key: 'A', text: { en: 'Too much walking' }, isCorrect: false },
              { key: 'B', text: { en: 'Improper lifting technique' }, isCorrect: true },
              { key: 'C', text: { en: 'Sitting too long' }, isCorrect: false },
              { key: 'D', text: { en: 'Talking too much' }, isCorrect: false }
            ],
            explanation: { en: 'Most back injuries occur from improper lifting and transfer techniques.' },
            orderIndex: 7
          },
          {
            question: { en: 'Should you lift with your back bent over?' },
            options: [
              { key: 'A', text: { en: 'Yes, it\'s easier' }, isCorrect: false },
              { key: 'B', text: { en: 'No, always keep back straight' }, isCorrect: true },
              { key: 'C', text: { en: 'Only for light objects' }, isCorrect: false },
              { key: 'D', text: { en: 'Sometimes' }, isCorrect: false }
            ],
            explanation: { en: 'Keep your back straight always - bending at waist causes injury.' },
            orderIndex: 8
          },
          {
            question: { en: 'What should you do if you feel pain while lifting?' },
            options: [
              { key: 'A', text: { en: 'Ignore it and continue' }, isCorrect: false },
              { key: 'B', text: { en: 'Stop immediately and report it' }, isCorrect: true },
              { key: 'C', text: { en: 'Finish the task first' }, isCorrect: false },
              { key: 'D', text: { en: 'Take pain medication and continue' }, isCorrect: false }
            ],
            explanation: { en: 'Stop immediately if you feel pain - it\'s your body warning you of injury risk.' },
            orderIndex: 9
          },
          {
            question: { en: 'Why should you avoid reaching or stretching while lifting?' },
            options: [
              { key: 'A', text: { en: 'It doesn\'t matter' }, isCorrect: false },
              { key: 'B', text: { en: 'It puts extra strain on your back and increases injury risk' }, isCorrect: true },
              { key: 'C', text: { en: 'It looks unprofessional' }, isCorrect: false },
              { key: 'D', text: { en: 'It takes too long' }, isCorrect: false }
            ],
            explanation: { en: 'Reaching and stretching while lifting greatly increases back injury risk.' },
            orderIndex: 10
          }
        ]
      },

      // Module 8: Medication Safety
      {
        title: { en: 'Medication Safety Basics', hi: 'दवा सुरक्षा मूल बातें' },
        description: { en: 'Understanding medication safety and caregiver responsibilities' },
        category: 'safety',
        contentType: 'slides',
        estimatedMinutes: 20,
        pointsValue: 150,
        passingScore: 85,
        isRequired: true,
        orderIndex: 8,
        slides: [
          {
            title: { en: 'Caregiver Role with Medications' },
            content: { en: 'Understand your scope - caregivers can remind, not administer medications.' },
            videoUrl: 'https://www.youtube.com/watch?v=DfZKnGmgKRk',
            bulletPoints: [
              { en: 'You can REMIND clients to take medications' },
              { en: 'You can OPEN containers if asked' },
              { en: 'You CANNOT pour or measure medications' },
              { en: 'You CANNOT give injections' },
              { en: 'You MUST document all medication activities' },
              { en: 'Report all refusals immediately' }
            ],
            orderIndex: 1
          },
          {
            title: { en: 'The 5 Rights of Medication' },
            content: { en: 'Always verify these 5 rights when assisting with medications.' },
            bulletPoints: [
              { en: 'Right client - verify identity' },
              { en: 'Right medication - check label carefully' },
              { en: 'Right dose - verify amount' },
              { en: 'Right time - follow schedule' },
              { en: 'Right route - oral, topical, etc.' }
            ],
            orderIndex: 2
          }
        ],
        quiz: [
          {
            question: { en: 'Can caregivers pour medications for clients?' },
            options: [
              { key: 'A', text: { en: 'Yes, always' }, isCorrect: false },
              { key: 'B', text: { en: 'No, only licensed personnel can administer' }, isCorrect: true },
              { key: 'C', text: { en: 'Yes, if family approves' }, isCorrect: false },
              { key: 'D', text: { en: 'Only for certain medications' }, isCorrect: false }
            ],
            explanation: { en: 'Caregivers can only remind - never pour, measure, or administer medications.' },
            orderIndex: 1
          },
          {
            question: { en: 'What are the 5 Rights of Medication?' },
            options: [
              { key: 'A', text: { en: 'Time, place, person, date, route' }, isCorrect: false },
              { key: 'B', text: { en: 'Client, medication, dose, time, route' }, isCorrect: true },
              { key: 'C', text: { en: 'Name, address, phone, date, time' }, isCorrect: false },
              { key: 'D', text: { en: 'Doctor, nurse, patient, pill, water' }, isCorrect: false }
            ],
            explanation: { en: 'The 5 Rights are: Right client, medication, dose, time, and route.' },
            orderIndex: 2
          },
          {
            question: { en: 'What should you do if a client refuses medication?' },
            options: [
              { key: 'A', text: { en: 'Force them to take it' }, isCorrect: false },
              { key: 'B', text: { en: 'Document refusal and notify supervisor immediately' }, isCorrect: true },
              { key: 'C', text: { en: 'Skip documentation' }, isCorrect: false },
              { key: 'D', text: { en: 'Give double dose later' }, isCorrect: false }
            ],
            explanation: { en: 'Always document refusals and notify supervisor - never force medication.' },
            orderIndex: 3
          },
          {
            question: { en: 'Can you open a medication container for a client?' },
            options: [
              { key: 'A', text: { en: 'No, never touch medications' }, isCorrect: false },
              { key: 'B', text: { en: 'Yes, you can open containers if asked' }, isCorrect: true },
              { key: 'C', text: { en: 'Only for over-the-counter medications' }, isCorrect: false },
              { key: 'D', text: { en: 'Only if family is present' }, isCorrect: false }
            ],
            explanation: { en: 'You can open containers if the client asks, but cannot pour or administer.' },
            orderIndex: 4
          },
          {
            question: { en: 'What should you check on a medication label?' },
            options: [
              { key: 'A', text: { en: 'Only the client name' }, isCorrect: false },
              { key: 'B', text: { en: 'Name, dose, time, and expiration date' }, isCorrect: true },
              { key: 'C', text: { en: 'Just the color of the pill' }, isCorrect: false },
              { key: 'D', text: { en: 'Nothing, just give it' }, isCorrect: false }
            ],
            explanation: { en: 'Always verify name, dose, time, and check expiration date.' },
            orderIndex: 5
          },
          {
            question: { en: 'Can caregivers give injections?' },
            options: [
              { key: 'A', text: { en: 'Yes, if trained' }, isCorrect: false },
              { key: 'B', text: { en: 'No, only licensed medical personnel' }, isCorrect: true },
              { key: 'C', text: { en: 'Yes, for insulin only' }, isCorrect: false },
              { key: 'D', text: { en: 'Yes, if family teaches you' }, isCorrect: false }
            ],
            explanation: { en: 'Only licensed nurses can give injections - this is outside caregiver scope.' },
            orderIndex: 6
          },
          {
            question: { en: 'What should you do if you notice a medication looks different than usual?' },
            options: [
              { key: 'A', text: { en: 'Give it anyway' }, isCorrect: false },
              { key: 'B', text: { en: 'Stop and contact supervisor or pharmacy' }, isCorrect: true },
              { key: 'C', text: { en: 'Ask the client if it looks right' }, isCorrect: false },
              { key: 'D', text: { en: 'Throw it away' }, isCorrect: false }
            ],
            explanation: { en: 'Never give medication that looks different - always verify with supervisor or pharmacy.' },
            orderIndex: 7
          },
          {
            question: { en: 'Should you document if a client takes their medication?' },
            options: [
              { key: 'A', text: { en: 'No, not necessary' }, isCorrect: false },
              { key: 'B', text: { en: 'Yes, always document medication activities' }, isCorrect: true },
              { key: 'C', text: { en: 'Only if they refuse' }, isCorrect: false },
              { key: 'D', text: { en: 'Only for prescription medications' }, isCorrect: false }
            ],
            explanation: { en: 'Always document all medication-related activities - taken, refused, or missed.' },
            orderIndex: 8
          },
          {
            question: { en: 'Where should medications be stored?' },
            options: [
              { key: 'A', text: { en: 'Anywhere convenient' }, isCorrect: false },
              { key: 'B', text: { en: 'In a cool, dry place as directed, out of reach of children' }, isCorrect: true },
              { key: 'C', text: { en: 'In the bathroom' }, isCorrect: false },
              { key: 'D', text: { en: 'In direct sunlight' }, isCorrect: false }
            ],
            explanation: { en: 'Store medications properly - cool, dry, secure location per instructions.' },
            orderIndex: 9
          },
          {
            question: { en: 'What should you do if you suspect a medication error?' },
            options: [
              { key: 'A', text: { en: 'Keep it secret' }, isCorrect: false },
              { key: 'B', text: { en: 'Report immediately to supervisor' }, isCorrect: true },
              { key: 'C', text: { en: 'Wait and see what happens' }, isCorrect: false },
              { key: 'D', text: { en: 'Fix it yourself' }, isCorrect: false }
            ],
            explanation: { en: 'Report any suspected medication errors immediately - client safety first.' },
            orderIndex: 10
          }
        ]
      }
    ];

    for (const moduleData of interactiveModules) {
      const module = new TrainingModule(moduleData);
      await module.save();
      console.log(`✅ Created: ${moduleData.title.en} (${moduleData.quiz.length} quiz questions)`);
    }

    console.log('\n🎉 Interactive training modules created successfully!');
    console.log(`📚 Total modules: ${interactiveModules.length}`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seedInteractiveModules();