import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5001/api';
const LOGO_URL = '/care-home-health-logo.png';

function TrainingModule() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [module, setModule] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    fetchModuleDetails();
  }, [id]);

  const fetchModuleDetails = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.get(`${API_URL}/training/modules/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setModule(response.data);
    } catch (error) {
      console.error('Error fetching module:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTrainingSlides = (moduleTitle) => {
    
    // ========================================
    // MODULE 1: WELCOME TO CARE HOME HEALTH
    // ========================================
    if (moduleTitle === 'Welcome to Care Home Health') {
      return [
        {
          type: 'title',
          title: 'Welcome to Care Home Health',
          subtitle: 'Your Journey as a Professional Caregiver Begins Here',
          image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=600&fit=crop'
        },
        {
          type: 'content',
          title: 'Our Story',
          points: [
            'Founded with a vision to provide compassionate, culturally sensitive care',
            'Serving diverse communities with respect and understanding',
            'You are now part of a mission to honor dignity and independence',
            'Our caregivers are compassionate companions, not just healthcare providers'
          ]
        },
        {
          type: 'content',
          title: 'Our Mission',
          points: [
            'Deliver exceptional home health care services',
            'Honor dignity, independence, and cultural values',
            'Provide not just physical care, but emotional support',
            'Make a profound difference in clients\' and families\' lives every day'
          ]
        },
        {
          type: 'reminder',
          title: 'Welcome to the Team',
          content: 'As a member of Care Home Health, you are the heart of our mission.',
          highlight: 'Your work makes a real, meaningful difference in the lives of those who need it most.'
        }
      ];
    }

    // ========================================
    // MODULE 2: DOCUMENTATION & AXISCARE
    // ========================================
    if (moduleTitle === 'Documentation & AxisCare' || moduleTitle === 'Documentation Training') {
      return [
        {
          type: 'title',
          title: 'Documentation Training',
          subtitle: '"If it was not documented, it was not done"',
          image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop'
        },
        {
          type: 'content',
          title: '1. What is Documentation?',
          points: [
            'Written form of communication',
            'Evidence of care, interactions, and outcomes',
            'Records interventions and client responses',
            'Supports present and future care needs'
          ]
        },
        {
          type: 'content',
          title: 'Documentation Portal - AxisCare',
          points: [
            'Home Health Care uses AxisCare',
            'AxisCare is used for all caregiver notes and logs',
            'Electronic system for documentation',
            'Accessible via mobile app and web'
          ]
        },
        {
          type: 'content',
          title: 'Why Documentation is Important',
          points: [
            '📞 Communication among care team',
            '⚖️ Legal record of care provided',
            '📚 Education and planning',
            '✅ Quality assurance',
            '🗓️ Care planning',
            '💰 Reimbursement support'
          ]
        },
        {
          type: 'content',
          title: '2. Key Elements of Documentation',
          points: [
            'Clear and easy to understand',
            'Truthful and accurate',
            'Complete and comprehensive',
            'Timely entries - document as soon as possible',
            'Factual, not opinion-based',
            'Neat and organized',
            'Respectful language always'
          ]
        },
        {
          type: 'content',
          title: '3. Daily Caregiver Log - Basics',
          points: [
            'Wake-up time',
            'Morning routine and hygiene',
            'Overnight accidents or incidents',
            'Meals and food intake - what and how much',
            'Activities participated in and mood throughout day'
          ]
        },
        {
          type: 'content',
          title: 'Daily Caregiver Log - Continued',
          points: [
            'Medication administration and any missed doses',
            'Blood pressure readings and vital signs',
            'Naps and bedtime routine',
            'Difficulties with daily activities',
            'Falls or mobility changes',
            'Emotional or behavioral changes'
          ]
        },
        {
          type: 'content',
          title: 'Closing the Daily Log',
          points: [
            'Summary of the day\'s activities',
            'Any concerns or unusual events',
            'Refusals (food, medications, care)',
            'Family notifications made',
            'Overall client condition assessment'
          ]
        },
        {
          type: 'content',
          title: 'Using the AxisCare App',
          points: [
            'Step 1: Open AxisCare app',
            'Step 2: Log in with your credentials',
            'Step 3: Answer required questions',
            'Step 4: Select your client',
            'Step 5: Click "Notes"',
            'Step 6: Enter your daily log'
          ]
        },
        {
          type: 'reminder',
          title: 'The Golden Rule',
          content: 'Documentation is a factual story of the client\'s day.',
          highlight: 'If it is not documented, it was not done.'
        },
        {
          type: 'quiz',
          title: 'Documentation Knowledge Check',
          questions: [
            {
              id: 1,
              question: 'What system does Home Health Care use for documentation?',
              options: ['AxisCare', 'Excel', 'Paper logs', 'Email'],
              correct: 0
            },
            {
              id: 2,
              question: 'Documentation should be factual and:',
              options: ['Opinion-based', 'Subjective', 'Accurate', 'Brief'],
              correct: 2
            },
            {
              id: 3,
              question: 'What is the golden rule of healthcare documentation?',
              options: [
                'Document at the end of the week',
                'If it was not documented, it was not done',
                'Only document problems',
                'Documentation is optional'
              ],
              correct: 1
            },
            {
              id: 4,
              question: 'Which should be included in the daily caregiver log?',
              options: [
                'Wake-up time only',
                'Meals only',
                'All activities, meals, medications, and mood',
                'Just medication administration'
              ],
              correct: 2
            },
            {
              id: 5,
              question: 'Why is documentation important?',
              options: [
                'Only for legal purposes',
                'Communication, legal record, quality assurance, and care planning',
                'Just for reimbursement',
                'To increase paperwork'
              ],
              correct: 1
            }
          ]
        }
      ];
    }

    // ========================================
    // MODULE 3: COMMUNICATION SKILLS (Cultural Expectations)
    // ========================================
    if (moduleTitle === 'Communication Skills' || moduleTitle === 'Effective Communication') {
      return [
        {
          type: 'title',
          title: 'Module 2: Cultural Expectations',
          subtitle: 'Understanding U.S. Family Expectations and Professional Standards',
          image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop'
        },
        {
          type: 'content',
          title: 'What You\'ll Learn in This Module',
          points: [
            'Understand U.S. family expectations of caregivers',
            'Recognize differences between independence and over-helping',
            'Respect personal space, tone, and professional boundaries',
            'Handle "You don\'t need to do that" moments appropriately',
            'Apply specialized care for various conditions',
            'Communicate using U.S. caregiving standards'
          ]
        },
        {
          type: 'content',
          title: 'U.S. Family Expectations - Priority #1',
          points: [
            '🛡️ SAFETY & SUPERVISION is the top priority',
            'Ensure safe environment (prevent falls, injuries, choking)',
            'Provide constant supervision when needed',
            'Follow emergency procedures (CPR/First Aid)',
            'Monitor health changes and report immediately'
          ]
        },
        {
          type: 'content',
          title: 'Personal Care Assistance',
          points: [
            'Bathing and grooming',
            'Dressing',
            'Toileting and hygiene',
            'Feeding or meal assistance',
            'Mobility support (walking, transfers, wheelchair help)',
            'Help with Activities of Daily Living (ADLs)'
          ]
        },
        {
          type: 'content',
          title: 'Medication Management',
          points: [
            'Remind clients to take medications',
            'Administer medication (if legally allowed and trained)',
            'Track medication schedules carefully',
            'Report side effects or missed doses immediately'
          ]
        },
        {
          type: 'content',
          title: 'Communication with Family',
          points: [
            'Regular updates on health and mood',
            'Immediate reporting of emergencies',
            'Honest, transparent communication',
            'Written care notes or daily logs',
            'Families value caregivers who treat loved ones with dignity'
          ]
        },
        {
          type: 'reminder',
          title: 'THE BIG CULTURAL DIFFERENCE',
          content: 'In many cultures, helping means doing everything for the person.',
          highlight: 'In the United States, helping means supporting them to do as much as they can by themselves. Independence = Dignity.'
        },
        {
          type: 'content',
          title: 'Independence vs Over-Helping - DON\'T ❌',
          points: [
            '❌ Feeding a client who can eat slowly by themselves',
            '❌ Dressing them without asking first',
            '❌ Cleaning their room without permission',
            '❌ Answering questions for them',
            '❌ Insisting on help when they decline'
          ]
        },
        {
          type: 'content',
          title: 'Independence vs Over-Helping - DO ✅',
          points: [
            '✅ "Would you like help cutting your food?"',
            '✅ "Would you prefer to try first?"',
            '✅ "Let me know if you need assistance"',
            '✅ Always ask before helping',
            '✅ Respect their choices and dignity'
          ]
        },
        {
          type: 'content',
          title: 'Tone of Voice to Use',
          points: [
            '✅ Preferred: Calm, respectful, friendly but professional',
            '❌ Avoid: Baby talk, overly familiar pet names, shouting',
            'GOOD: "Good morning, Mr. Smith. How are you feeling today?"',
            'NOT GOOD: "Okay Papa, now we are going to eat!"',
            'Use Mr./Ms. + last name until told otherwise'
          ]
        },
        {
          type: 'content',
          title: 'Personal Space - Why It Matters',
          points: [
            'Physical distance ~ arm\'s length during conversation',
            'Always knock before entering rooms',
            'Ask before touching or adjusting clothing',
            'Respect private belongings',
            'Example: "May I come in?" before entering bedroom',
            'Example: "Is it okay if I fix your shirt?"'
          ]
        },
        {
          type: 'content',
          title: 'Handling "You Don\'t Need to Do That"',
          points: [
            'Client may want independence or privacy',
            '✅ CORRECT: "Of course. Let me know if you change your mind."',
            '❌ DON\'T: Insist, argue, or force assistance',
            '❌ DON\'T: Say "But it\'s my job!"',
            'If safety concern: "May I stay close while you try?"'
          ]
        },
        {
          type: 'content',
          title: 'Professional Boundaries',
          points: [
            '❌ Don\'t: Hug without consent, call clients "Mom/Dad"',
            '❌ Don\'t: Borrow money or accept expensive gifts',
            '❌ Don\'t: Share your financial or personal problems',
            '✅ Do: Maintain professional relationship always',
            'You are a support person and professional - not family'
          ]
        },
        {
          type: 'content',
          title: 'Specialized Care - Alzheimer\'s/Dementia',
          points: [
            'Provide constant supervision to prevent wandering',
            'Use simple, calm communication',
            'Redirect agitation without arguing',
            'Create structured daily routines',
            'Ensure home safety (remove hazards, lock doors if needed)'
          ]
        },
        {
          type: 'content',
          title: 'Specialized Care - Parkinson\'s Disease',
          points: [
            'Assist with mobility and fall prevention',
            'Help with fine motor tasks (buttoning, eating)',
            'Monitor medication timing strictly',
            'Encourage safe exercise',
            'Allow extra time for all activities'
          ]
        },
        {
          type: 'content',
          title: 'Specialized Care - Stroke Recovery',
          points: [
            'Assist with physical therapy exercises',
            'Help with transfers (bed to wheelchair)',
            'Support speech practice',
            'Prevent pressure sores',
            'Monitor for signs of another stroke'
          ]
        },
        {
          type: 'content',
          title: 'Real-Life Scenario Practice',
          points: [
            'Scenario 1: Client refuses shower',
            '❌ Wrong: "You must shower today"',
            '✅ Better: "Would you prefer a shower now or after lunch?"',
            '',
            'Scenario 2: Client wants mismatched clothes',
            '✅ Unless unsafe: Allow it - respect personal choice'
          ]
        },
        {
          type: 'content',
          title: 'Mindset Shift for Professional Caregivers',
          points: [
            'FROM: "I must take care of them like my own parent"',
            'TO: "I must respect their independence like a professional"',
            '',
            'This mindset protects:',
            '• Client rights and dignity',
            '• Your professional role',
            '• Agency license and reputation'
          ]
        },
        {
          type: 'reminder',
          title: 'Key Messages to Remember',
          content: '"Always ask before helping" • "Respect choices even if you disagree" • "Be friendly but stay professional"',
          highlight: 'Independence is dignity in America. Support - don\'t control.'
        },
        {
          type: 'quiz',
          title: 'Cultural Expectations Quiz',
          questions: [
            {
              id: 1,
              question: 'What does "independence = dignity" mean in U.S. caregiving?',
              options: [
                'Do everything for the client',
                'Support clients to do as much as they can themselves',
                'Leave clients alone completely',
                'Only help when family asks'
              ],
              correct: 1
            },
            {
              id: 2,
              question: 'A client says "You don\'t need to do that." What should you do?',
              options: [
                'Insist because it\'s your job',
                'Say "Of course" and respect their wish',
                'Get upset and leave',
                'Tell their family'
              ],
              correct: 1
            },
            {
              id: 3,
              question: 'What tone of voice is appropriate?',
              options: [
                'Baby talk to be friendly',
                'Calling them "Papa" or "Mama"',
                'Calm, respectful, and professional',
                'Very loud so they hear'
              ],
              correct: 2
            },
            {
              id: 4,
              question: 'Before entering a client\'s bedroom, you should:',
              options: [
                'Walk right in',
                'Knock and wait for permission',
                'Open door slowly',
                'Call their name loudly'
              ],
              correct: 1
            },
            {
              id: 5,
              question: 'Which is proper support (not over-helping)?',
              options: [
                'Feed them when they can eat slowly',
                'Ask "Would you like help cutting your food?"',
                'Dress them without asking',
                'Clean room without permission'
              ],
              correct: 1
            }
          ]
        }
      ];
    }

    // ========================================
    // MODULE 4: SAFETY & INFECTION CONTROL (Elder-Care Reinforcement)
    // ========================================
    if (moduleTitle === 'Safety & Infection Control') {
      return [
        {
          type: 'title',
          title: 'Module 3: Elder-Care Reinforcement',
          subtitle: 'Non-Clinical Care for Safety, Comfort, and Dignity',
          image: 'https://images.unsplash.com/photo-1581579186913-45ac3e6efe93?w=800&h=600&fit=crop'
        },
        {
          type: 'content',
          title: 'Key Areas of Non-Clinical Elder Care',
          points: [
            '1️⃣ Daily Routine Support: Bathing, dressing, toileting, feeding, hygiene',
            '2️⃣ Safety and Fall Prevention: Monitor mobility, remove hazards',
            '3️⃣ Emotional Support: Companionship, reassurance',
            '4️⃣ Nutrition and Hydration: Regular meals and water',
            '5️⃣ Observation: Notice changes, report to family',
            '6️⃣ Respect and Dignity: Patience, respect, kindness - always'
          ]
        },
        {
          type: 'content',
          title: 'Purpose of Elder-Care Reinforcement',
          points: [
            'Prevent accidents and injuries',
            'Reduce stress for client and caregiver',
            'Maintain consistent daily routine',
            'Improve quality of life for elderly patients',
            'Make your caregiving job safer and more structured'
          ]
        },
        {
          type: 'content',
          title: 'Dementia Care - DO\'S ✅',
          points: [
            'Speak slowly and clearly; use simple sentences',
            'Example: "Mr. Sharma, it\'s time to drink water. Here is your cup"',
            'Give ONE instruction at a time',
            'Use positive reinforcement: "You did a great job!"',
            'Maintain routine to reduce confusion',
            'Encourage independence while offering help'
          ]
        },
        {
          type: 'content',
          title: 'Dementia Care - DON\'TS ❌',
          points: [
            '❌ Don\'t argue or correct them harshly',
            '❌ Don\'t rush tasks - they need time',
            '❌ Avoid multiple questions at once',
            '❌ Don\'t show frustration or anger',
            'Example: Patient says "I need to go to work"',
            '✅ Redirect gently: "Okay, let\'s have breakfast first"'
          ]
        },
        {
          type: 'content',
          title: 'Parkinson\'s Disease - Overview',
          points: [
            'Progressive nervous system disorder affecting movement',
            'Symptoms: Tremors, stiffness, balance problems, slower movements',
            'Allow EXTRA TIME for walking and daily activities',
            'Encourage exercises (with physiotherapist guidance)',
            'Monitor medication timings - STRICTLY on schedule',
            'Use adaptive devices: walking sticks, non-slip mats, cups with lids'
          ]
        },
        {
          type: 'content',
          title: 'Parkinson\'s - Handling Scenarios',
          points: [
            'Scenario: Mrs. Kaur trembles while drinking tea',
            '✅ Action: Use cup with lid, offer gentle support',
            '',
            'Scenario: Mr. Singh struggles to get up from chair',
            '✅ Action: Stand close, offer arm support',
            '✅ Say: "Hold my arm, push yourself up slowly"'
          ]
        },
        {
          type: 'content',
          title: 'Mobility Awareness - Key Principles',
          points: [
            '1. Know Patient\'s Condition: Observe weakness, tremors, movements',
            '2. Safe Environments: Remove rugs, clutter; use night lights',
            '3. Assistive Devices: Canes, walkers, grab bars - check stability',
            '4. Proper Footwear: Non-slip shoes, avoid slippery slippers',
            '5. Communication: "I\'m going to help you stand up slowly now"',
            '6. Observe Fatigue: Watch for dizziness, trembling, shortness of breath'
          ]
        },
        {
          type: 'content',
          title: 'Fall Risk by Disease Condition',
          points: [
            '🧠 Stroke: One-sided weakness; support weaker side; use gait belts',
            '🤝 Parkinson\'s: Shuffling gait, freezing; break into small movements',
            '💭 Dementia/Alzheimer\'s: May wander at night; keep hallways clear',
            '👴 General Frailty: Weak muscles, joint stiffness, poor balance',
            'Always use slow, mindful steps: lift, place, shift'
          ]
        },
        {
          type: 'content',
          title: 'Stroke Patient Example',
          points: [
            'Scenario: Mrs. Rani has left-sided weakness',
            'Caregiver Action:',
            '• Stand on her LEFT side',
            '• Support her arm and waist',
            '• Move slowly to toilet',
            '• Use gait belt if trained'
          ]
        },
        {
          type: 'content',
          title: 'Parkinson\'s Patient Example',
          points: [
            'Scenario: Mr. Singh freezes mid-step',
            'Caregiver Says:',
            '"Let\'s lift one foot slowly, then the other."',
            '"I am right here with you."',
            'Break movement into small, manageable steps'
          ]
        },
        {
          type: 'content',
          title: 'Dementia Patient - Nighttime Example',
          points: [
            'Scenario: Patient wants to go outside at night',
            'Caregiver Action:',
            'Keep hallways clear and night lights on',
            'Redirect calmly:',
            '"It\'s dark outside, let\'s stay here."',
            '"I\'ll sit with you until you feel better."'
          ]
        },
        {
          type: 'content',
          title: 'Helping Patient Get Up from Bed',
          points: [
            'Step 1: Explain the process clearly',
            'Step 2: Position on strong side (if stroke-affected)',
            'Step 3: Support at waist or shoulders',
            'Step 4: Let patient dangle legs before standing',
            'Step 5: Move slowly and steadily',
            'Step 6: Check for dizziness before walking'
          ]
        },
        {
          type: 'content',
          title: 'Transferring to Toilet or Chair',
          points: [
            'Use assistive devices if needed',
            'Stand close to the patient',
            'Support and guide slowly',
            'Example for Parkinson\'s patient:',
            '"Hold my arm, step by step, steady..."',
            '"Very good, almost there"'
          ]
        },
        {
          type: 'content',
          title: 'Nighttime Etiquette',
          points: [
            'Approach quietly; turn on SOFT lights (not bright)',
            'Speak gently; avoid loud movements',
            'Check if patient needs toilet, water, or comfort',
            'Ensure safety before moving: remove obstacles',
            'Keep slippers/non-slip socks ready',
            'Remain calm, avoid scolding, offer reassurance'
          ]
        },
        {
          type: 'content',
          title: 'Nighttime Scenarios by Disease',
          points: [
            '🧠 Alzheimer\'s - Wakes crying: "It\'s okay, I\'m here. You\'re safe"',
            '🚶 Stroke - Needs toilet: Support weaker side, move slowly',
            '🤝 Parkinson\'s - Wakes wanting to move: Provide walker, "Take it slow"',
            '😴 General awakening: Remain calm, offer reassurance'
          ]
        },
        {
          type: 'content',
          title: 'Emotional Reassurance - 5 Scripts',
          points: [
            '1. Dementia upset: "I understand you\'re scared. I\'m here. Let\'s breathe together"',
            '2. Stroke frustrated: "I see moving is hard. We\'ll do it slowly together"',
            '3. Parkinson\'s tremors: "I know your hands are shaking. I\'ll help you"',
            '4. Nighttime confusion: "It\'s the middle of the night. You are safe"',
            '5. General anxiety: "I\'m here with you. You are not alone"'
          ]
        },
        {
          type: 'content',
          title: 'Extra Care Tips',
          points: [
            'Check for sudden health changes before moving patient',
            'Encourage physiotherapist-approved exercises',
            'Document incidents of near-falls or slips',
            'Teach patients slow, mindful steps: lift, place, shift',
            'Keep emergency items within reach',
            'Stay alert to changes in condition'
          ]
        },
        {
          type: 'reminder',
          title: 'Remember Always',
          content: 'Non-clinical elder-care helps prevent accidents, reduce stress, maintain routine, and improve quality of life.',
          highlight: 'Treat all elders with patience, respect, and kindness. Your care makes a real difference.'
        },
        {
          type: 'quiz',
          title: 'Elder-Care Knowledge Check',
          questions: [
            {
              id: 1,
              question: 'When caring for a dementia patient, you should:',
              options: [
                'Argue when they are confused',
                'Give multiple instructions at once',
                'Speak slowly and clearly with simple sentences',
                'Rush them through tasks'
              ],
              correct: 2
            },
            {
              id: 2,
              question: 'A Parkinson\'s patient trembles while drinking. What should you do?',
              options: [
                'Take the cup away',
                'Use a cup with lid and offer gentle support',
                'Tell them to hold tighter',
                'Ignore the trembling'
              ],
              correct: 1
            },
            {
              id: 3,
              question: 'To prevent falls, you should:',
              options: [
                'Let them walk alone',
                'Remove rugs, use night lights, and non-slip mats',
                'Keep lights off at night',
                'Rush them to save time'
              ],
              correct: 1
            },
            {
              id: 4,
              question: 'A patient with Alzheimer\'s wakes crying at night. You should say:',
              options: [
                '"Stop crying, it\'s just a dream"',
                '"It\'s okay, I\'m here. You\'re safe"',
                '"Go back to sleep immediately"',
                'Nothing, leave the room'
              ],
              correct: 1
            },
            {
              id: 5,
              question: 'When helping a stroke patient get up, you should:',
              options: [
                'Pull them up quickly',
                'Support their weaker side and move slowly',
                'Let them do it alone',
                'Push from behind'
              ],
              correct: 1
            }
          ]
        }
      ];
    }

    // ========================================
    // MODULE 5: CARING FOR CLIENTS WITH DEMENTIA
    // ========================================
    if (moduleTitle === 'Caring for Clients with Dementia') {
      return [
        {
          type: 'title',
          title: 'Caring for Clients with Dementia',
          subtitle: 'Understanding and Providing Compassionate Dementia Care',
          image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=600&fit=crop'
        },
        {
          type: 'content',
          title: 'What is Dementia?',
          points: [
            'Affects memory, thinking, behavior, and daily activities',
            'Progressive condition - gets worse over time',
            'Each person experiences it differently',
            'Requires patience, empathy, and consistency from caregivers',
            'Not a normal part of aging - it\'s a medical condition'
          ]
        },
        {
          type: 'content',
          title: 'Communication - Speak Effectively',
          points: [
            'Speak SLOWLY and CLEARLY',
            'Use SIMPLE sentences',
            'Give ONE instruction at a time',
            'Example: "Mr. Sharma, it\'s time to drink water. Here is your cup"',
            'NOT: "Mr. Sharma, let\'s get you some water and then we\'ll eat lunch and take your medicine"'
          ]
        },
        {
          type: 'content',
          title: 'Positive Reinforcement',
          points: [
            'Praise small achievements',
            'Example: "You did a great job holding your cup!"',
            'Celebrate every success, no matter how small',
            'This builds confidence and reduces anxiety',
            'Focus on what they CAN do, not what they can\'t'
          ]
        },
        {
          type: 'content',
          title: 'Maintain Routine',
          points: [
            'Keep same schedule every day',
            'Same time for meals, activities, bedtime',
            'Routine reduces confusion and anxiety',
            'Predictability provides comfort and security',
            'Changes in routine can cause agitation'
          ]
        },
        {
          type: 'content',
          title: 'What NOT to Do - Critical Don\'ts',
          points: [
            '❌ NEVER argue or correct them harshly',
            '❌ DON\'T rush tasks - allow plenty of time',
            '❌ AVOID asking multiple questions at once',
            '❌ DON\'T show frustration or anger',
            'Remember: Their confusion is NOT intentional'
          ]
        },
        {
          type: 'content',
          title: 'Redirection Technique',
          points: [
            'Patient says: "I need to go to work"',
            '❌ WRONG: "You don\'t work anymore. You\'re retired!"',
            '✅ RIGHT: "Okay, let\'s have breakfast first"',
            '',
            'Why this works:',
            '• Doesn\'t cause argument or distress',
            '• Gently redirects to current task',
            '• Maintains their dignity'
          ]
        },
        {
          type: 'content',
          title: 'Safety Considerations',
          points: [
            'Provide constant supervision to prevent wandering',
            'Remove hazards from home environment',
            'Lock doors if needed (check with family)',
            'Keep pathways clear and well-lit',
            'May wander or get confused at night',
            'Ensure home safety at all times'
          ]
        },
        {
          type: 'content',
          title: 'Encouraging Independence',
          points: [
            'Encourage them to do what they CAN',
            'Offer help, don\'t force it',
            'Break tasks into simple steps',
            'Be patient - allow extra time',
            'Celebrate their efforts and successes'
          ]
        },
        {
          type: 'reminder',
          title: 'Golden Rules of Dementia Care',
          content: 'Patience • Simple Communication • Routine • Positive Reinforcement',
          highlight: 'Never argue. Always redirect gently with kindness and understanding.'
        },
        {
          type: 'quiz',
          title: 'Dementia Care Quiz',
          questions: [
            {
              id: 1,
              question: 'How should you communicate with a dementia patient?',
              options: [
                'Use complex sentences',
                'Speak slowly with simple sentences, one instruction at a time',
                'Speak very quickly',
                'Ask multiple questions'
              ],
              correct: 1
            },
            {
              id: 2,
              question: 'A dementia patient says they need to go to work. You should:',
              options: [
                'Tell them they don\'t work anymore',
                'Argue with them',
                'Redirect gently: "Okay, let\'s have breakfast first"',
                'Ignore them'
              ],
              correct: 2
            },
            {
              id: 3,
              question: 'What is the best way to reduce confusion in dementia patients?',
              options: [
                'Change routine frequently',
                'Maintain consistent daily routine',
                'Keep them isolated',
                'Provide no structure'
              ],
              correct: 1
            },
            {
              id: 4,
              question: 'When a dementia patient completes a task, you should:',
              options: [
                'Move on quickly to next task',
                'Criticize if not perfect',
                'Praise the achievement with positive reinforcement',
                'Say nothing'
              ],
              correct: 2
            },
            {
              id: 5,
              question: 'If a dementia patient becomes agitated, you should:',
              options: [
                'Argue to correct their thinking',
                'Stay calm and try to redirect their attention',
                'Leave them alone',
                'Raise your voice'
              ],
              correct: 1
            }
          ]
        }
      ];
    }

    // ========================================
    // MODULE 6: HAND WASHING TECHNIQUE
    // ========================================
    if (moduleTitle === 'Hand Washing Technique') {
      return [
        {
          type: 'title',
          title: 'Hand Washing Technique',
          subtitle: 'The #1 Way to Prevent Infection',
          image: 'https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=800&h=600&fit=crop'
        },
        {
          type: 'content',
          title: 'Why Hand Hygiene Matters',
          points: [
            'Hand hygiene is your FIRST line of defense against infection',
            'Prevents spread of illness to clients and yourself',
            'Required by healthcare regulations',
            'Simple but CRITICAL safety practice',
            'Can save lives'
          ]
        },
        {
          type: 'content',
          title: 'When to Wash Your Hands',
          points: [
            'BEFORE and AFTER all client contact',
            'BEFORE handling food or medications',
            'AFTER using the restroom',
            'AFTER contact with any bodily fluids',
            'WHENEVER hands are visibly soiled',
            'AFTER removing gloves'
          ]
        },
        {
          type: 'content',
          title: 'Proper Hand Washing Technique - Steps',
          points: [
            'Step 1: Wet hands with clean running water',
            'Step 2: Apply soap and lather well',
            'Step 3: Scrub for at least 20 seconds',
            'Step 4: Clean between fingers, under nails, back of hands',
            'Step 5: Rinse thoroughly under running water',
            'Step 6: Dry with clean towel or air dry'
          ]
        },
        {
          type: 'content',
          title: 'How Long is 20 Seconds?',
          points: [
            'Hum "Happy Birthday" song twice',
            'Count slowly from 1 to 20',
            'Sing your ABCs',
            'DON\'T rush - full 20 seconds minimum',
            'This timing kills most germs effectively'
          ]
        },
        {
          type: 'content',
          title: 'Hand Sanitizer - When to Use',
          points: [
            'Use when soap and water not available',
            'Must be at least 60% alcohol content',
            'Apply to palm, rub all surfaces until dry',
            'NOT a substitute for handwashing when hands are visibly dirty',
            'Soap and water is ALWAYS preferred when available'
          ]
        },
        {
          type: 'reminder',
          title: 'Critical Reminder',
          content: 'Hand hygiene is the single most important thing you can do to prevent infection.',
          highlight: 'Wash your hands properly, every time. No shortcuts. Lives depend on it.'
        },
        {
          type: 'quiz',
          title: 'Hand Washing Quiz',
          questions: [
            {
              id: 1,
              question: 'How long should you wash your hands?',
              options: [
                '5 seconds',
                'At least 20 seconds',
                '1 minute',
                'Hand washing time doesn\'t matter'
              ],
              correct: 1
            },
            {
              id: 2,
              question: 'When should you wash your hands?',
              options: [
                'Only when visibly dirty',
                'Once per shift',
                'Before and after all client contact',
                'Only after using restroom'
              ],
              correct: 2
            },
            {
              id: 3,
              question: 'Hand sanitizer should be:',
              options: [
                'Used instead of handwashing always',
                'At least 60% alcohol when soap unavailable',
                'Any strength is fine',
                'Never used in healthcare'
              ],
              correct: 1
            },
            {
              id: 4,
              question: 'Proper handwashing includes:',
              options: [
                'Just palms',
                'Between fingers, under nails, back of hands',
                'Only fingertips',
                'Quick rinse is enough'
              ],
              correct: 1
            },
            {
              id: 5,
              question: 'You should wash hands after:',
              options: [
                'Removing gloves only',
                'Contact with bodily fluids only',
                'All of the above situations',
                'Never after gloves'
              ],
              correct: 2
            }
          ]
        }
      ];
    }

    // ========================================
    // MODULE 7: UNDERSTANDING BODY MECHANICS
    // ========================================
    if (moduleTitle === 'Understanding Body Mechanics') {
      return [
        {
          type: 'title',
          title: 'Understanding Body Mechanics',
          subtitle: 'Prevent Injury While Caring for Clients',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop'
        },
        {
          type: 'content',
          title: 'What is Body Mechanics?',
          points: [
            'How you use your body during physical tasks',
            'Proper positioning to prevent injury',
            'Essential for lifting, transferring, and assisting clients',
            'Protects YOUR back and joints',
            'Keeps clients safe during transfers'
          ]
        },
        {
          type: 'content',
          title: 'Basic Principles',
          points: [
            '1. Keep your back straight - don\'t bend at waist',
            '2. Bend at knees and hips - use leg muscles',
            '3. Keep load close to your body',
            '4. Use wide base of support - feet shoulder-width apart',
            '5. Avoid twisting - pivot with your feet',
            '6. Get help for heavy lifts - don\'t do alone'
          ]
        },
        {
          type: 'content',
          title: 'Lifting Safely',
          points: [
            'Stand close to the person',
            'Bend your knees, keep back straight',
            'Hold firmly but gently',
            'Lift with your legs, NOT your back',
            'Move smoothly - no jerking motions',
            'If too heavy - GET HELP'
          ]
        },
        {
          type: 'content',
          title: 'Transferring a Client',
          points: [
            'Explain what you\'re going to do',
            'Position yourself properly',
            'Use gait belt if trained',
            'Support at waist, not arms',
            'Move slowly and smoothly',
            'Watch for signs of pain or distress'
          ]
        },
        {
          type: 'content',
          title: 'Common Mistakes to Avoid',
          points: [
            '❌ Bending from the waist instead of knees',
            '❌ Twisting while lifting',
            '❌ Reaching too far',
            '❌ Lifting alone when you need help',
            '❌ Rushing the movement',
            '❌ Not communicating with the client'
          ]
        },
        {
          type: 'content',
          title: 'Protecting Your Back',
          points: [
            'Back injuries are common in caregiving',
            'Use proper technique EVERY time',
            'Strengthen your core muscles',
            'Wear supportive footwear',
            'Ask for help when needed - not a sign of weakness',
            'Report pain or discomfort immediately'
          ]
        },
        {
          type: 'reminder',
          title: 'Your Safety Matters',
          content: 'You cannot provide good care if you are injured.',
          highlight: 'Always use proper body mechanics. Protect yourself to protect your clients.'
        },
        {
          type: 'quiz',
          title: 'Body Mechanics Quiz',
          questions: [
            {
              id: 1,
              question: 'When lifting, you should:',
              options: [
                'Bend at the waist',
                'Bend at the knees and keep back straight',
                'Twist while lifting',
                'Reach as far as possible'
              ],
              correct: 1
            },
            {
              id: 2,
              question: 'The best way to prevent back injury is to:',
              options: [
                'Lift quickly',
                'Use proper body mechanics every time',
                'Work through the pain',
                'Lift alone to prove strength'
              ],
              correct: 1
            },
            {
              id: 3,
              question: 'Your feet should be:',
              options: [
                'Close together',
                'Shoulder-width apart for stability',
                'Crossed',
                'Position doesn\'t matter'
              ],
              correct: 1
            },
            {
              id: 4,
              question: 'When should you ask for help with a transfer?',
              options: [
                'Never, do it yourself',
                'Only if client is very heavy',
                'When transfer is difficult or client is at risk',
                'Only on weekends'
              ],
              correct: 2
            },
            {
              id: 5,
              question: 'While transferring, you should:',
              options: [
                'Move quickly to save time',
                'Twist your body',
                'Move smoothly and pivot with your feet',
                'Pull from a distance'
              ],
              correct: 2
            }
          ]
        }
      ];
    }

    // ========================================
    // MODULE 8: MEDICATION SAFETY BASICS
    // ========================================
    if (moduleTitle === 'Medication Safety Basics') {
      return [
        {
          type: 'title',
          title: 'Medication Safety Basics',
          subtitle: 'Understanding Your Responsibilities with Medications',
          image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&h=600&fit=crop'
        },
        {
          type: 'content',
          title: 'Caregiver Role with Medications',
          points: [
            'Remind clients to take medications on time',
            'Observe and report medication effects',
            'Document all medication administration',
            'Know what you are legally allowed to do',
            'State laws vary - always check your scope of practice'
          ]
        },
        {
          type: 'content',
          title: 'The 5 Rights of Medication',
          points: [
            '1. RIGHT PATIENT - Verify client identity',
            '2. RIGHT MEDICATION - Check label carefully',
            '3. RIGHT DOSE - Correct amount',
            '4. RIGHT TIME - On schedule',
            '5. RIGHT ROUTE - Oral, topical, etc.'
          ]
        },
        {
          type: 'content',
          title: 'Medication Reminders',
          points: [
            'Set alarms or timers for medication times',
            'Use pill organizers if allowed',
            'Check medication schedule daily',
            'Remind client gently: "Mr. Smith, it\'s time for your medicine"',
            'Never skip or delay without consulting supervisor'
          ]
        },
        {
          type: 'content',
          title: 'Observing for Side Effects',
          points: [
            'Watch for unusual symptoms',
            'Dizziness, nausea, rash, confusion',
            'Changes in behavior or mood',
            'Report ANY concerns immediately',
            'Document what you observe'
          ]
        },
        {
          type: 'content',
          title: 'What to Report Immediately',
          points: [
            '🚨 Client refuses to take medication',
            '🚨 Missed dose',
            '🚨 Possible side effects or reactions',
            '🚨 Client vomits after medication',
            '🚨 Confusion about which medication to take',
            '🚨 Medication appears different than usual'
          ]
        },
        {
          type: 'content',
          title: 'Safe Medication Practices',
          points: [
            'Never leave medications unattended',
            'Store medications properly (temperature, light)',
            'Check expiration dates',
            'Keep medications in original containers',
            'Never share medications between clients',
            'Dispose of medications properly'
          ]
        },
        {
          type: 'content',
          title: 'Documentation Requirements',
          points: [
            'Document EVERY medication given',
            'Include: medication name, dose, time given',
            'Note if client refused or medication was missed',
            'Document any reactions or side effects',
            'Use AxisCare for all medication documentation'
          ]
        },
        {
          type: 'reminder',
          title: 'Critical Safety Message',
          content: 'Medication errors can cause serious harm or death.',
          highlight: 'Always follow protocols. When in doubt, contact your supervisor immediately.'
        },
        {
          type: 'quiz',
          title: 'Medication Safety Quiz',
          questions: [
            {
              id: 1,
              question: 'The 5 Rights of Medication include:',
              options: [
                'Patient, medication, dose, time, route',
                'Only patient and medication',
                'Just the right dose',
                'Only documentation'
              ],
              correct: 0
            },
            {
              id: 2,
              question: 'If a client refuses medication, you should:',
              options: [
                'Force them to take it',
                'Skip it and say nothing',
                'Report it immediately to supervisor',
                'Give it later without telling anyone'
              ],
              correct: 2
            },
            {
              id: 3,
              question: 'You notice a client has dizziness after taking medication. You should:',
              options: [
                'Wait and see if it gets worse',
                'Report it immediately',
                'Give them coffee',
                'Ignore it'
              ],
              correct: 1
            },
            {
              id: 4,
              question: 'Medications should be:',
              options: [
                'Left on the counter',
                'Stored properly and never left unattended',
                'Shared between clients',
                'Kept anywhere convenient'
              ],
              correct: 1
            },
            {
              id: 5,
              question: 'Every medication administration must be:',
              options: [
                'Remembered mentally',
                'Documented in AxisCare',
                'Told to family later',
                'Written on paper'
              ],
              correct: 1
            }
          ]
        }
      ];
    }

    // ========================================
    // DEFAULT SLIDES (for any other modules)
    // ========================================
    return [
      {
        type: 'title',
        title: moduleTitle || 'Training Module',
        subtitle: 'Complete this training to enhance your caregiving skills',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop'
      },
      {
        type: 'content',
        title: 'Module Overview',
        points: [
          'This module contains important information for caregivers',
          'Please review all content carefully',
          'Take notes as needed',
          'Complete the quiz to test your knowledge',
          'You need 80% or higher to pass'
        ]
      },
      {
        type: 'quiz',
        title: 'Knowledge Check',
        questions: [
          {
            id: 1,
            question: 'Have you reviewed all the module content carefully?',
            options: [
              'Yes, I have reviewed everything',
              'No, I need more time',
              'Partially completed',
              'Not sure'
            ],
            correct: 0
          }
        ]
      }
    ];
  };

  const slides = module ? getTrainingSlides(module.title?.en) : [];

  const handleQuizAnswer = (questionId, answerIndex) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const submitQuiz = () => {
    const quizSlide = slides.find(s => s.type === 'quiz');
    if (!quizSlide) return;

    let correctCount = 0;
    quizSlide.questions.forEach(q => {
      if (quizAnswers[q.id] === q.correct) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / quizSlide.questions.length) * 100);
    setScore(finalScore);
    setShowResults(true);
  };

  const completeModule = async () => {
    try {
      const token = localStorage.getItem('authToken');
      await axios.post(
        `${API_URL}/training/modules/${id}/complete`,
        { score },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate('/dashboard');
    } catch (error) {
      console.error('Error completing module:', error);
      navigate('/dashboard');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  if (!module || slides.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="text-center bg-white p-12 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Module not found</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const currentSlideData = slides[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src={LOGO_URL} 
              alt="Logo" 
              className="h-16 w-auto mr-4"
              onError={(e) => e.target.style.display = 'none'}
            />
            <div>
              <h1 className="text-xl font-bold text-gray-900">{module?.title?.en}</h1>
              <p className="text-sm text-gray-500">
                Slide {currentSlide + 1} of {slides.length}
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium"
          >
            Exit Training
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 h-2">
          <div
            className="bg-indigo-600 h-2 transition-all duration-300"
            style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Slide Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* TITLE SLIDE */}
        {currentSlideData?.type === 'title' && (
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-fadeIn">
            {currentSlideData.image && (
              <div className="relative h-96 overflow-hidden">
                <img
                  src={currentSlideData.image}
                  alt={currentSlideData.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
            )}
            <div className="p-16 text-center">
              <h1 className="text-6xl font-bold text-gray-900 mb-6 animate-slideIn">
                {currentSlideData.title}
              </h1>
              <p className="text-3xl text-indigo-600 font-semibold animate-slideIn">
                {currentSlideData.subtitle}
              </p>
            </div>
          </div>
        )}

        {/* CONTENT SLIDE */}
        {currentSlideData?.type === 'content' && (
          <div className="bg-white rounded-2xl shadow-2xl p-12 animate-fadeIn">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              {currentSlideData.title}
            </h2>
            <ul className="space-y-4">
              {currentSlideData.points.map((point, index) => (
                <li 
                  key={index} 
                  className="flex items-start text-xl animate-slideIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="text-indigo-600 mr-4 text-2xl flex-shrink-0">•</span>
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
            {currentSlideData.image && (
              <img
                src={currentSlideData.image}
                alt={currentSlideData.title}
                className="w-full h-64 object-cover rounded-xl mt-8 shadow-lg"
              />
            )}
          </div>
        )}

        {/* REMINDER SLIDE */}
        {currentSlideData?.type === 'reminder' && (
          <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-2xl shadow-2xl p-12 text-white text-center animate-fadeIn">
            <h2 className="text-4xl font-bold mb-6">{currentSlideData.title}</h2>
            <p className="text-2xl mb-8 leading-relaxed">{currentSlideData.content}</p>
            <div className="bg-white text-gray-900 rounded-xl p-8 shadow-xl">
              <p className="text-3xl font-bold text-red-600 animate-pulse">
                {currentSlideData.highlight}
              </p>
            </div>
          </div>
        )}

        {/* QUIZ SLIDE */}
        {currentSlideData?.type === 'quiz' && !showResults && (
          <div className="bg-white rounded-2xl shadow-2xl p-12 animate-fadeIn">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
              {currentSlideData.title}
            </h2>
            <p className="text-center text-gray-600 mb-8 text-lg">
              Answer all questions to complete the module. You need 80% to pass.
            </p>
            <div className="space-y-8">
              {currentSlideData.questions.map((q, qIndex) => (
                <div key={q.id} className="border-b pb-6">
                  <p className="text-xl font-semibold text-gray-800 mb-4">
                    {qIndex + 1}. {q.question}
                  </p>
                  <div className="space-y-3">
                    {q.options.map((option, oIndex) => (
                      <label
                        key={oIndex}
                        className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          quizAnswers[q.id] === oIndex 
                            ? 'border-indigo-600 bg-indigo-50 shadow-md' 
                            : 'border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`question-${q.id}`}
                          value={oIndex}
                          checked={quizAnswers[q.id] === oIndex}
                          onChange={() => handleQuizAnswer(q.id, oIndex)}
                          className="mr-3 h-5 w-5 text-indigo-600"
                        />
                        <span className="text-lg">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={submitQuiz}
              disabled={Object.keys(quizAnswers).length !== currentSlideData.questions.length}
              className="mt-8 w-full px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-xl transition-all shadow-lg"
            >
              {Object.keys(quizAnswers).length === currentSlideData.questions.length 
                ? 'Submit Quiz' 
                : `Answer All Questions (${Object.keys(quizAnswers).length}/${currentSlideData.questions.length})`
              }
            </button>
          </div>
        )}

        {/* QUIZ RESULTS */}
        {currentSlideData?.type === 'quiz' && showResults && (
          <div className="bg-white rounded-2xl shadow-2xl p-12 text-center animate-fadeIn">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Quiz Results</h2>
            <div className="text-9xl font-bold mb-6">
              {score >= 80 ? (
                <span className="text-green-600 animate-bounce">{score}%</span>
              ) : (
                <span className="text-red-600">{score}%</span>
              )}
            </div>
            <div className="text-6xl mb-6">
              {score >= 80 ? '🎉' : '😔'}
            </div>
            <p className="text-2xl text-gray-700 mb-8">
              {score >= 80 
                ? 'Congratulations! You passed!' 
                : 'You need 80% to pass. Please try again.'}
            </p>
            {score >= 80 ? (
              <div className="space-y-4">
                <p className="text-lg text-gray-600">
                  You earned <strong className="text-indigo-600">{module?.pointsValue || 100} points</strong>!
                </p>
                <button
                  onClick={completeModule}
                  className="px-8 py-4 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 text-xl shadow-lg"
                >
                  Complete Module & Return to Dashboard
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setShowResults(false);
                  setQuizAnswers({});
                  setCurrentSlide(slides.findIndex(s => s.type === 'quiz'));
                }}
                className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 text-xl shadow-lg"
              >
                Retake Quiz
              </button>
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button
            onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
            disabled={currentSlide === 0 || showResults}
            className="px-8 py-4 bg-gray-600 text-white font-semibold rounded-xl hover:bg-gray-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
          >
            ← Previous
          </button>
          {currentSlide < slides.length - 1 && !showResults && (
            <button
              onClick={() => setCurrentSlide(prev => Math.min(slides.length - 1, prev + 1))}
              className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all shadow-lg"
            >
              Next →
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in;
        }
        
        .animate-slideIn {
          animation: slideIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

// QUIZ RESULTS (Updated to show correct/incorrect answers)
{currentSlideData?.type === 'quiz' && showResults && (
  <div className="bg-white rounded-2xl shadow-2xl p-12 animate-fadeIn">
    <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">Quiz Results</h2>
    
    <div className="text-9xl font-bold mb-6 text-center">
      {score >= 80 ? (
        <span className="text-green-600 animate-bounce">{score}%</span>
      ) : (
        <span className="text-red-600">{score}%</span>
      )}
    </div>
    
    <div className="text-6xl mb-6 text-center">
      {score >= 80 ? '🎉' : '😔'}
    </div>
    
    <p className="text-2xl text-gray-700 mb-8 text-center">
      {score >= 80 
        ? 'Congratulations! You passed!' 
        : 'You need 80% to pass. Review the answers below and try again.'}
    </p>

    {/* Show Question Review */}
    <div className="mb-8 bg-gray-50 rounded-xl p-6">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Question Review</h3>
      <div className="space-y-6">
        {currentSlideData.questions.map((q, qIndex) => {
          const userAnswer = quizAnswers[q.id];
          const isCorrect = userAnswer === q.correct;
          
          return (
            <div 
              key={q.id} 
              className={`p-6 rounded-lg border-2 ${
                isCorrect 
                  ? 'bg-green-50 border-green-300' 
                  : 'bg-red-50 border-red-300'
              }`}
            >
              {/* Question */}
              <div className="flex items-start mb-4">
                <span className={`text-3xl mr-3 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                  {isCorrect ? '✓' : '✗'}
                </span>
                <div className="flex-1">
                  <p className="text-lg font-semibold text-gray-800 mb-4">
                    {qIndex + 1}. {q.question}
                  </p>
                  
                  {/* Show all options with indicators */}
                  <div className="space-y-2">
                    {q.options.map((option, oIndex) => {
                      const isUserAnswer = userAnswer === oIndex;
                      const isCorrectAnswer = q.correct === oIndex;
                      
                      return (
                        <div 
                          key={oIndex}
                          className={`p-3 rounded-lg border-2 ${
                            isCorrectAnswer && isUserAnswer
                              ? 'bg-green-100 border-green-400'
                              : isCorrectAnswer
                              ? 'bg-green-50 border-green-300'
                              : isUserAnswer
                              ? 'bg-red-100 border-red-400'
                              : 'bg-white border-gray-200'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-base text-gray-800">{option}</span>
                            <div className="flex items-center space-x-2">
                              {isUserAnswer && (
                                <span className={`text-sm font-semibold ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                                  Your Answer
                                </span>
                              )}
                              {isCorrectAnswer && (
                                <span className="text-sm font-semibold text-green-700 flex items-center">
                                  ✓ Correct
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation if answer was wrong */}
                  {!isCorrect && (
                    <div className="mt-4 p-4 bg-white rounded-lg border-l-4 border-blue-500">
                      <p className="text-sm font-semibold text-blue-900 mb-1">💡 Learning Point:</p>
                      <p className="text-sm text-gray-700">
                        The correct answer is: <strong>{q.options[q.correct]}</strong>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>

    {/* Action Buttons */}
    {score >= 80 ? (
      <div className="space-y-4 text-center">
        <p className="text-lg text-gray-600">
          You earned <strong className="text-indigo-600 text-2xl">{module?.pointsValue || 100} points</strong>!
        </p>
        <button
          onClick={completeModule}
          className="px-8 py-4 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 text-xl shadow-lg transition-all"
        >
          Complete Module & Return to Dashboard
        </button>
      </div>
    ) : (
      <div className="space-y-4 text-center">
        <p className="text-lg text-red-600 font-semibold">
          Review the correct answers above and try again to earn full points!
        </p>
        <button
          onClick={() => {
            setShowResults(false);
            setQuizAnswers({});
            setCurrentSlide(slides.findIndex(s => s.type === 'quiz'));
          }}
          className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 text-xl shadow-lg transition-all"
        >
          Retake Quiz
        </button>
        <p className="text-sm text-gray-500">
          Review the training slides if needed before retaking the quiz
        </p>
      </div>
    )}
  </div>
)}

export default TrainingModule;