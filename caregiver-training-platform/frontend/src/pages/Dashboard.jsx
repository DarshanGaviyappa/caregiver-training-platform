import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5001/api';
const LOGO_URL = '/care-home-health-logo.png';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [modules, setModules] = useState([]);
  const [stats, setStats] = useState({ completedModules: 0, totalModules: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    await fetchUserData();
    await fetchModules();
  };

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.get(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('👤 User data:', response.data);
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching user:', error);
      if (error.response?.status === 401) {
        localStorage.removeItem('authToken');
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchModules = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.get(`${API_URL}/training/modules`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('📚 Modules fetched:', response.data);
      setModules(response.data);
      
      const completedCount = response.data.filter(m => m.progress?.status === 'completed').length;
      const requiredCount = response.data.filter(m => m.isRequired).length;
      
      setStats({ completedModules: completedCount, totalModules: requiredCount });
    } catch (error) {
      console.error('Error fetching modules:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  const handleLearnMore = (moduleId) => {
    navigate(`/module/${moduleId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  const overviewModules = modules.slice(0, 4);
  const trainingModules = modules.slice(4);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Caregiver Training Platform</h1>
              <p className="text-sm text-gray-500">Care Home Health</p>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="font-semibold text-gray-900">{user?.firstName} {user?.lastName}</p>
                <p className="text-sm text-gray-500">{user?.email}</p>
              </div>
              <button
                onClick={() => window.location.href = '/analytics'}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium text-sm"
              >
                📊 Analytics
              </button>
              <button onClick={handleLogout} className="text-gray-600 hover:text-gray-900 font-medium">
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome, {user?.firstName}!</h2>
              <p className="text-gray-600 text-lg">Ready to continue your caregiver training journey?</p>
            </div>
            <div className="ml-6">
              <img 
                src={LOGO_URL}
                alt="Care Home Health Logo" 
                className="h-24 w-auto object-contain"
                onError={(e) => e.target.style.display = 'none'}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-1">Completed Modules</p>
            <p className="text-3xl font-bold text-gray-900">{stats.completedModules} / {stats.totalModules}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-1">Total Points</p>
            <p className="text-3xl font-bold text-indigo-600">{user?.points || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-1">Current Level</p>
            <p className="text-3xl font-bold text-purple-600">{user?.level || 1}</p>
          </div>
        </div>

        {overviewModules.length > 0 && (
          <div className="mb-8 bg-white rounded-lg shadow overflow-hidden">
            <div className="relative h-96 bg-gradient-to-r from-cyan-600 to-blue-700">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/90 to-blue-700/90"></div>
              <div className="relative z-10 h-full flex items-center justify-center px-8">
                <div className="text-center text-white max-w-4xl">
                  <h2 className="text-5xl font-bold mb-6">Introduction & Overview</h2>
                  <p className="text-2xl text-cyan-100 leading-relaxed">
                    Welcome to Care Home Health. Learn about our mission, values, and the essential guidelines that make you an exceptional caregiver.
                  </p>
                </div>
              </div>
            </div>

            <div className="divide-y">
              {overviewModules.map((module, index) => {
                const backgrounds = [
                  'bg-gradient-to-r from-cyan-50 to-blue-50',
                  'bg-white',
                  'bg-gradient-to-r from-gray-50 to-slate-50',
                  'bg-white'
                ];
                
                const images = [
                  'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&h=400&fit=crop',
                  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
                  'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=400&fit=crop',
                  'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&h=400&fit=crop'
                ];

                const details = [
                  'Today, our home health care business stands as a testament to the power of empathy, compassion, and cultural understanding. We are proud to serve our community, offering a lifeline to families navigating the complexities of caring for their aging loved ones.',
                  'Documentation is the written record of all care provided. It serves as legal evidence, enables communication, supports quality assurance, and ensures continuity of care.',
                  'Effective communication is the foundation of quality caregiving. Learn techniques for clear communication with clients who may have hearing loss, cognitive impairment, or language barriers.',
                  'Your safety and your client\'s safety are paramount. Learn essential infection control practices including hand hygiene, PPE use, and fall prevention strategies.'
                ];

                return (
                  <div key={module._id} className={`${backgrounds[index]} overflow-hidden`}>
                    <div className="grid md:grid-cols-2 gap-8 p-8">
                      <div className={index % 2 === 0 ? 'order-1' : 'order-2'}>
                        <h4 className="text-2xl font-bold text-gray-900 mb-4">{module.title?.en || 'Module'}</h4>
                        <p className="text-gray-700 text-lg leading-relaxed mb-6">
                          {details[index] || module.description?.en}
                        </p>
                        <button 
                          onClick={() => handleLearnMore(module._id)}
                          className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-md flex items-center space-x-2"
                        >
                          <span>Learn More</span>
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>
                      <div className={index % 2 === 0 ? 'order-2' : 'order-1'}>
                        <img 
                          src={images[index]}
                          alt={module.title?.en}
                          className="w-full h-80 object-cover rounded-xl shadow-lg"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/600x400/6366f1/ffffff?text=Training';
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mb-8 bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b">
            <h3 className="text-xl font-bold text-gray-900">Caregiver Resources</h3>
            <p className="text-sm text-gray-600 mt-1">Visual guides to support your journey</p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-4 gap-6">
              {[
                { title: 'Hand Hygiene', subtitle: 'Proper handwashing', color: 'blue' },
                { title: 'Safe Transfers', subtitle: 'Mobility assistance', color: 'purple' },
                { title: 'Communication', subtitle: 'Connecting with clients', color: 'green' },
                { title: 'Safety First', subtitle: 'PPE and infection control', color: 'red' }
              ].map((item, i) => (
                <div key={i} className={`bg-${item.color}-100 rounded-lg p-6 text-center hover:shadow-lg transition-shadow`}>
                  <div className={`w-full h-48 bg-${item.color}-200 rounded-lg mb-4 flex items-center justify-center overflow-hidden`}>
                    <img 
                      src={`https://picsum.photos/seed/${item.title}/400/300`} 
                      alt={item.title} 
                      className="w-full h-full object-cover rounded-lg" 
                    />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow mb-8">
          <div className="px-6 py-4 border-b">
            <h3 className="text-xl font-bold text-gray-900">Interactive Training Modules</h3>
            <p className="text-sm text-gray-600 mt-1">Complete these modules with videos and quizzes</p>
          </div>
          
          {trainingModules.length > 0 ? (
            <div className="divide-y">
              {trainingModules.map((module) => {
                const isCompleted = module.progress?.status === 'completed';
                
                return (
                  <div key={module._id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="text-xl font-bold text-gray-900">{module.title?.en || 'Module'}</h4>
                          {isCompleted ? (
                            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                              ✓ COMPLETED
                            </span>
                          ) : module.isRequired ? (
                            <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full">
                              REQUIRED
                            </span>
                          ) : (
                            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                              Optional
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 text-base leading-relaxed mb-3">{module.description?.en || ''}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>📹 Video included</span>
                          <span>📝 Quiz required</span>
                          {isCompleted && module.progress?.score && (
                            <span className="text-green-600 font-semibold">
                              Score: {module.progress.score}%
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <button
                        onClick={() => navigate(`/training/${module._id}`)}
                        className="ml-6 px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-md whitespace-nowrap"
                      >
                        {isCompleted ? 'Review' : 'Start Training'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center text-gray-500">
              <p className="text-lg">No additional training modules available</p>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-gray-900 text-white mt-16">
        <div className="w-full h-64 bg-gray-800">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00601548459395!3d40.71277597933044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a3165e0e7e7%3A0x4c2d7f2e6d4b3c0!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1234567890123"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Care Home Health Location"
          ></iframe>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="bg-white rounded-lg p-4 mb-4 inline-block">
                <h3 className="text-2xl font-bold text-cyan-600">Care Home Health</h3>
              </div>
              <p className="text-gray-400 mb-4">Compassionate care for your loved ones</p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="https://care-homehealth.com" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
                <li><a href="https://care-homehealth.com/about-us" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="https://care-homehealth.com/services" className="text-gray-400 hover:text-white transition-colors">Services</a></li>
                <li><a href="https://care-homehealth.com/blogs" className="text-gray-400 hover:text-white transition-colors">Blogs</a></li>
                <li><a href="https://care-homehealth.com/careers" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Personal Care</li>
                <li>Home Assistance</li>
                <li>24/7 Support</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Contact Info</h4>
              <div className="space-y-3 text-gray-400 text-sm">
                <p>📍 CT, PA, MD, MA, NJ, GA</p>
                <p>📞 <a href="tel:781-632-4292" className="hover:text-white">781-632-4292</a></p>
                <p>📧 <a href="mailto:manisha@care-homehealth.com" className="hover:text-white">manisha@care-homehealth.com</a></p>
                <p>🕐 9:00 AM – 5:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <p className="text-center text-gray-400">
              Care-Homehealth.Com © Copyright-2025 All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Dashboard;