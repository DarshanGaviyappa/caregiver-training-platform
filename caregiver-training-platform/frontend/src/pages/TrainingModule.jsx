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
  const [quizResult, setQuizResult] = useState(null); // ✅ NEW: stores detailed result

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
    // MODULE 3: COMMUNICATION SKILLS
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
          type: 'reminder',
          title: 'THE BIG CULTURAL DIFFERENCE',
          content: 'In many cultures, helping means doing everything for the person.',
          highlight: 'In the United States, helping means supporting them to do as much as they can by themselves. Independence = Dignity.'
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
    // MODULE 4: SAFETY & INFECTION CONTROL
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
              options: ['5 seconds', 'At least 20 seconds', '1 minute', 'Hand washing time doesn\'t matter'],
              correct: 1
            },
            {
              id: 2,
              question: 'When should you wash your hands?',
              options: ['Only when visibly dirty', 'Once per shift', 'Before and after all client contact', 'Only after using restroom'],
              correct: 2
            },
            {
              id: 3,
              question: 'Hand sanitizer should be:',
              options: ['Used instead of handwashing always', 'At least 60% alcohol when soap unavailable', 'Any strength is fine', 'Never used in healthcare'],
              correct: 1
            },
            {
              id: 4,
              question: 'Proper handwashing includes:',
              options: ['Just palms', 'Between fingers, under nails, back of hands', 'Only fingertips', 'Quick rinse is enough'],
              correct: 1
            },
            {
              id: 5,
              question: 'You should wash hands after:',
              options: ['Removing gloves only', 'Contact with bodily fluids only', 'All of the above situations', 'Never after gloves'],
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
              options: ['Bend at the waist', 'Bend at the knees and keep back straight', 'Twist while lifting', 'Reach as far as possible'],
              correct: 1
            },
            {
              id: 2,
              question: 'The best way to prevent back injury is to:',
              options: ['Lift quickly', 'Use proper body mechanics every time', 'Work through the pain', 'Lift alone to prove strength'],
              correct: 1
            },
            {
              id: 3,
              question: 'Your feet should be:',
              options: ['Close together', 'Shoulder-width apart for stability', 'Crossed', 'Position doesn\'t matter'],
              correct: 1
            },
            {
              id: 4,
              question: 'When should you ask for help with a transfer?',
              options: ['Never, do it yourself', 'Only if client is very heavy', 'When transfer is difficult or client is at risk', 'Only on weekends'],
              correct: 2
            },
            {
              id: 5,
              question: 'While transferring, you should:',
              options: ['Move quickly to save time', 'Twist your body', 'Move smoothly and pivot with your feet', 'Pull from a distance'],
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
              options: ['Patient, medication, dose, time, route', 'Only patient and medication', 'Just the right dose', 'Only documentation'],
              correct: 0
            },
            {
              id: 2,
              question: 'If a client refuses medication, you should:',
              options: ['Force them to take it', 'Skip it and say nothing', 'Report it immediately to supervisor', 'Give it later without telling anyone'],
              correct: 2
            },
            {
              id: 3,
              question: 'You notice a client has dizziness after taking medication. You should:',
              options: ['Wait and see if it gets worse', 'Report it immediately', 'Give them coffee', 'Ignore it'],
              correct: 1
            },
            {
              id: 4,
              question: 'Medications should be:',
              options: ['Left on the counter', 'Stored properly and never left unattended', 'Shared between clients', 'Kept anywhere convenient'],
              correct: 1
            },
            {
              id: 5,
              question: 'Every medication administration must be:',
              options: ['Remembered mentally', 'Documented in AxisCare', 'Told to family later', 'Written on paper'],
              correct: 1
            }
          ]
        }
      ];
    }

    // DEFAULT
    return [
      {
        type: 'title',
        title: moduleTitle || 'Training Module',
        subtitle: 'Complete this training to enhance your caregiving skills',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop'
      },
      {
        type: 'quiz',
        title: 'Knowledge Check',
        questions: [
          {
            id: 1,
            question: 'Have you reviewed all the module content carefully?',
            options: ['Yes, I have reviewed everything', 'No, I need more time', 'Partially completed', 'Not sure'],
            correct: 0
          }
        ]
      }
    ];
  };

  const slides = module ? getTrainingSlides(module.title?.en) : [];

  const handleQuizAnswer = (questionId, answerIndex) => {
    setQuizAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
  };

  // ✅ FIXED: submitQuiz now builds a full quizResult object
  const submitQuiz = () => {
    const quizSlide = slides.find(s => s.type === 'quiz');
    if (!quizSlide) return;

    let correctCount = 0;
    const questionResults = quizSlide.questions.map(q => {
      const selected = quizAnswers[q.id];
      const isCorrect = selected === q.correct;
      if (isCorrect) correctCount++;
      return {
        question: q.question,
        options: q.options,
        selected,
        correct: q.correct,
        isCorrect
      };
    });

    const score = Math.round((correctCount / quizSlide.questions.length) * 100);
    const passed = score >= 80;

    setQuizResult({
      score,
      correctCount,
      totalQuestions: quizSlide.questions.length,
      passed,
      pointsEarned: passed ? (module?.pointsValue || 100) : 0,
      questionResults
    });
    setShowResults(true);
  };

  const retakeQuiz = () => {
    setShowResults(false);
    setQuizAnswers({});
    setQuizResult(null);
    setCurrentSlide(slides.findIndex(s => s.type === 'quiz'));
  };

  const completeModule = async () => {
    try {
      const token = localStorage.getItem('authToken');
      await axios.post(
        `${API_URL}/training/modules/${id}/complete`,
        { score: quizResult?.score },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (error) {
      console.error('Error completing module:', error);
    } finally {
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
          <button onClick={() => navigate('/dashboard')} className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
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
            <img src={LOGO_URL} alt="Logo" className="h-16 w-auto mr-4" onError={e => e.target.style.display = 'none'} />
            <div>
              <h1 className="text-xl font-bold text-gray-900">{module?.title?.en}</h1>
              <p className="text-sm text-gray-500">Slide {currentSlide + 1} of {slides.length}</p>
            </div>
          </div>
          <button onClick={() => navigate('/dashboard')} className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium">
            Exit Training
          </button>
        </div>
        <div className="w-full bg-gray-200 h-2">
          <div className="bg-indigo-600 h-2 transition-all duration-300" style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}></div>
        </div>
      </div>

      {/* Slide Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* TITLE SLIDE */}
        {currentSlideData?.type === 'title' && (
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-fadeIn">
            {currentSlideData.image && (
              <div className="relative h-96 overflow-hidden">
                <img src={currentSlideData.image} alt={currentSlideData.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
            )}
            <div className="p-16 text-center">
              <h1 className="text-6xl font-bold text-gray-900 mb-6">{currentSlideData.title}</h1>
              <p className="text-3xl text-indigo-600 font-semibold">{currentSlideData.subtitle}</p>
            </div>
          </div>
        )}

        {/* CONTENT SLIDE */}
        {currentSlideData?.type === 'content' && (
          <div className="bg-white rounded-2xl shadow-2xl p-12 animate-fadeIn">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">{currentSlideData.title}</h2>
            <ul className="space-y-4">
              {currentSlideData.points.map((point, i) => (
                <li key={i} className="flex items-start text-xl">
                  <span className="text-indigo-600 mr-4 text-2xl flex-shrink-0">•</span>
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* REMINDER SLIDE */}
        {currentSlideData?.type === 'reminder' && (
          <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-2xl shadow-2xl p-12 text-white text-center animate-fadeIn">
            <h2 className="text-4xl font-bold mb-6">{currentSlideData.title}</h2>
            <p className="text-2xl mb-8 leading-relaxed">{currentSlideData.content}</p>
            <div className="bg-white text-gray-900 rounded-xl p-8 shadow-xl">
              <p className="text-3xl font-bold text-red-600 animate-pulse">{currentSlideData.highlight}</p>
            </div>
          </div>
        )}

        {/* QUIZ SLIDE */}
        {currentSlideData?.type === 'quiz' && !showResults && (
          <div className="bg-white rounded-2xl shadow-2xl p-12 animate-fadeIn">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">{currentSlideData.title}</h2>
            <p className="text-center text-gray-600 mb-8 text-lg">Answer all questions to complete the module. You need 80% to pass.</p>
            <div className="space-y-8">
              {currentSlideData.questions.map((q, qIndex) => (
                <div key={q.id} className="border-b pb-6">
                  <p className="text-xl font-semibold text-gray-800 mb-4">{qIndex + 1}. {q.question}</p>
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
                : `Answer All Questions (${Object.keys(quizAnswers).length}/${currentSlideData.questions.length})`}
            </button>
          </div>
        )}

        {/* ✅ FIXED QUIZ RESULTS */}
        {currentSlideData?.type === 'quiz' && showResults && quizResult && (
          <div className="bg-white rounded-2xl shadow-2xl p-12 animate-fadeIn">
            <div className="text-center mb-10">

              {/* Pass / Fail Icon */}
              {quizResult.passed ? (
                <>
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                    <svg className="w-12 h-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-4xl font-bold text-green-600 mb-2">Congratulations! 🎉</h2>
                  <p className="text-xl text-gray-600">You passed the training!</p>
                </>
              ) : (
                <>
                  <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-12 h-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-red-600 mb-2">Not quite there yet</h2>
                  <p className="text-gray-600">You need 80% to pass. Review the material and try again!</p>
                </>
              )}

              {/* Score Summary */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 mt-8 mb-6">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <p className={`text-5xl font-bold mb-1 ${quizResult.passed ? 'text-green-600' : 'text-red-600'}`}>
                      {quizResult.score}%
                    </p>
                    <p className="text-sm text-gray-600">Your Score</p>
                  </div>
                  <div>
                    <p className="text-5xl font-bold text-indigo-600 mb-1">
                      {quizResult.correctCount}/{quizResult.totalQuestions}
                    </p>
                    <p className="text-sm text-gray-600">Correct Answers</p>
                  </div>
                </div>
              </div>

              {/* Points Earned */}
              {quizResult.passed && quizResult.pointsEarned > 0 && (
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 mb-6">
                  <p className="text-2xl font-bold text-yellow-600">
                    🌟 +{quizResult.pointsEarned} Points Earned!
                  </p>
                </div>
              )}
            </div>

            {/* Per-Question Review */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Question Review</h3>
              <div className="space-y-4">
                {quizResult.questionResults.map((qr, idx) => (
                  <div
                    key={idx}
                    className={`p-5 rounded-xl border-2 ${qr.isCorrect ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`text-2xl flex-shrink-0 ${qr.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                        {qr.isCorrect ? '✅' : '❌'}
                      </span>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800 mb-2">{idx + 1}. {qr.question}</p>
                        <p className={`text-sm mb-1 ${qr.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                          Your answer: <strong>{qr.options[qr.selected]}</strong>
                        </p>
                        {!qr.isCorrect && (
                          <p className="text-sm text-green-700">
                            Correct answer: <strong>{qr.options[qr.correct]}</strong>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center">
              {quizResult.passed ? (
                <button
                  onClick={completeModule}
                  className="px-10 py-4 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 text-xl shadow-lg"
                >
                  Complete Module & Return to Dashboard
                </button>
              ) : (
                <button
                  onClick={retakeQuiz}
                  className="px-10 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 text-xl shadow-lg"
                >
                  Retake Quiz
                </button>
              )}
            </div>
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
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.5s ease-in; }
        .animate-slideIn { animation: slideIn 0.6s ease-out forwards; }
      `}</style>
    </div>
  );
}

export default TrainingModule;