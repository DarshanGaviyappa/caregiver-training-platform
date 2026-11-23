import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const API_URL = 'http://localhost:5001/api';
const AI_URL = 'http://localhost:8001';

const COLORS = { High: '#ef4444', Medium: '#f59e0b', Low: '#22c55e' };
const CHART_COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

function AnalyticsDashboard() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [highRisk, setHighRisk] = useState([]);
  const [workload, setWorkload] = useState([]);
  const [insurance, setInsurance] = useState([]);
  const [visitTypes, setVisitTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', text: "Hi! I'm CareBot 🤖 Ask me anything about caregiving, patient conditions, or documentation." }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [fallRisk, setFallRisk] = useState(null);
  const [vitalsForm, setVitalsForm] = useState({
    systolic: 140, diastolic: 90, heart_rate: 100,
    temp_f: 98.6, glucose: 150, spo2: 94, age: 80, missed_visits_30d: 2
  });

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [s, h, w, i, v] = await Promise.all([
        fetch(`${AI_URL}/api/analytics/summary`).then(r => r.json()),
        fetch(`${AI_URL}/api/analytics/high-risk-patients?limit=10`).then(r => r.json()),
        fetch(`${AI_URL}/api/analytics/caregiver-workload`).then(r => r.json()),
        fetch(`${AI_URL}/api/analytics/insurance-distribution`).then(r => r.json()),
        fetch(`${AI_URL}/api/analytics/visit-types`).then(r => r.json()),
      ]);
      setSummary(s); setHighRisk(h.patients);
      setWorkload(w.caregivers); setInsurance(i.distribution);
      setVisitTypes(v.visit_types);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const sendChat = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatInput('');
    setChatMessages(p => [...p, { role: 'user', text: userMsg }]);
    setChatLoading(true);
    try {
      const res = await fetch(`${AI_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      setChatMessages(p => [...p, { role: 'assistant', text: data.response }]);
    } catch {
      setChatMessages(p => [...p, { role: 'assistant', text: 'Sorry, CareBot is unavailable right now.' }]);
    }
    setChatLoading(false);
  };

  const predictFallRisk = async () => {
    try {
      const res = await fetch(`${AI_URL}/api/predict/fall-risk`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(vitalsForm)
      });
      const data = await res.json();
      setFallRisk(data);
    } catch (e) { console.error(e); }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent"></div>
    </div>
  );

  const riskPieData = summary ? [
    { name: 'High Risk', value: summary.risk_distribution.high },
    { name: 'Medium Risk', value: summary.risk_distribution.medium },
    { name: 'Low Risk', value: summary.risk_distribution.low },
  ] : [];

  const visitBarData = summary ? [
    { name: 'Completed', value: summary.visit_stats.completed, fill: '#22c55e' },
    { name: 'Missed', value: summary.visit_stats.missed, fill: '#ef4444' },
    { name: 'Other', value: summary.visit_stats.total - summary.visit_stats.completed - summary.visit_stats.missed, fill: '#6366f1' },
  ] : [];

  const riskColor = { Critical: 'red', High: 'orange', Medium: 'yellow', Low: 'green' };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Patient Analytics Dashboard</h1>
            <p className="text-sm text-gray-500">Care Home Health — AI-Powered Insights</p>
          </div>
          <button onClick={() => navigate('/dashboard')} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium">
            ← Back to Training
          </button>
        </div>
        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-6 flex space-x-1 pb-0">
          {['overview', 'patients', 'predictions', 'chatbot'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg capitalize transition-colors ${
                activeTab === tab ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:text-gray-900'
              }`}>
              {tab === 'chatbot' ? '🤖 CareBot' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-4 gap-4">
              {[
                { label: 'Total Patients', value: summary?.total_patients, color: 'indigo', icon: '👥' },
                { label: 'High Risk', value: summary?.risk_distribution.high, color: 'red', icon: '⚠️' },
                { label: 'Visit Completion', value: `${summary?.visit_stats.completion_rate}%`, color: 'green', icon: '✅' },
                { label: 'Total Visits', value: summary?.visit_stats.total?.toLocaleString(), color: 'purple', icon: '🏥' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl shadow p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{s.icon}</span>
                    <span className={`text-xs px-2 py-1 rounded-full bg-${s.color}-100 text-${s.color}-700 font-medium`}>Live</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{s.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Risk Distribution</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={riskPieData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({name, value}) => `${name}: ${value}`}>
                      {riskPieData.map((_, i) => (
                        <Cell key={i} fill={Object.values(COLORS)[i]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Visit Statistics</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={visitBarData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#6366f1">
                      {visitBarData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Insurance + Visit Types */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Insurance Distribution</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={insurance.slice(0,6)} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis type="category" dataKey="insurance" width={80} tick={{fontSize:11}} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#6366f1" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Visit Types</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={visitTypes} dataKey="count" nameKey="type" cx="50%" cy="50%" outerRadius={80}>
                      {visitTypes.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(v, n, p) => [v, p.payload.type]} />
                    <Legend formatter={(v, e) => e.payload.type} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* PATIENTS TAB */}
        {activeTab === 'patients' && (
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <div className="px-6 py-4 border-b flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">High Risk Patients</h3>
              <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">{highRisk.length} patients</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    {['Patient', 'Age', 'City', 'Insurance', 'Avg BP', 'HR', 'SpO2', 'Glucose', 'Risk Points', 'Risk Level', 'Action'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {highRisk.map((p, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">{p.patient_name}</td>
                      <td className="px-4 py-3 text-gray-600">{p.age}</td>
                      <td className="px-4 py-3 text-gray-600">{p.city}, {p.state}</td>
                      <td className="px-4 py-3 text-gray-600">{p.insurance}</td>
                      <td className="px-4 py-3 font-medium text-red-600">{p.avg_systolic_7d}/{p.avg_diastolic_7d}</td>
                      <td className="px-4 py-3 text-gray-600">{p.avg_heart_rate_7d}</td>
                      <td className="px-4 py-3 text-gray-600">{p.avg_spo2_7d}%</td>
                      <td className="px-4 py-3 text-gray-600">{p.avg_glucose_7d}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">{p.risk_points_7d}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                          p.risk_level === 'High' ? 'bg-red-100 text-red-700' :
                          p.risk_level === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'}`}>
                          {p.risk_level}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => { setVitalsForm({
                          systolic: p.avg_systolic_7d, diastolic: p.avg_diastolic_7d,
                          heart_rate: p.avg_heart_rate_7d, temp_f: 98.6,
                          glucose: p.avg_glucose_7d, spo2: p.avg_spo2_7d,
                          age: p.age, missed_visits_30d: p.missed_visits_30d
                        }); setActiveTab('predictions'); }}
                          className="px-3 py-1 bg-indigo-600 text-white rounded text-xs hover:bg-indigo-700">
                          Assess
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PREDICTIONS TAB */}
        {activeTab === 'predictions' && (
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">🔮 Fall Risk Predictor</h3>
              <div className="space-y-3">
                {[
                  ['Systolic BP', 'systolic', 60, 250],
                  ['Diastolic BP', 'diastolic', 40, 160],
                  ['Heart Rate', 'heart_rate', 30, 200],
                  ['Temperature (°F)', 'temp_f', 95, 108],
                  ['Glucose', 'glucose', 40, 400],
                  ['SpO2 (%)', 'spo2', 70, 100],
                  ['Age', 'age', 60, 110],
                  ['Missed Visits (30d)', 'missed_visits_30d', 0, 30],
                ].map(([label, key, min, max]) => (
                  <div key={key} className="flex items-center justify-between">
                    <label className="text-sm text-gray-600 w-40">{label}</label>
                    <input type="number" min={min} max={max}
                      value={vitalsForm[key]}
                      onChange={e => setVitalsForm(p => ({...p, [key]: parseFloat(e.target.value)}))}
                      className="w-24 px-2 py-1 border rounded text-sm text-center" />
                  </div>
                ))}
                <button onClick={predictFallRisk}
                  className="w-full mt-4 px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold">
                  Run Assessment
                </button>
              </div>
            </div>

            {fallRisk && (
              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Assessment Results</h3>
                <div className={`p-4 rounded-xl mb-4 ${
                  fallRisk.risk_level === 'Critical' ? 'bg-red-50 border-2 border-red-300' :
                  fallRisk.risk_level === 'High' ? 'bg-orange-50 border-2 border-orange-300' :
                  fallRisk.risk_level === 'Medium' ? 'bg-yellow-50 border-2 border-yellow-300' :
                  'bg-green-50 border-2 border-green-300'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-bold">{fallRisk.risk_level} Risk</span>
                    <span className="text-3xl font-bold">{Math.round(fallRisk.fall_probability * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className={`h-3 rounded-full ${
                      fallRisk.risk_level === 'Critical' ? 'bg-red-500' :
                      fallRisk.risk_level === 'High' ? 'bg-orange-500' :
                      fallRisk.risk_level === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`} style={{width: `${fallRisk.fall_probability * 100}%`}}></div>
                  </div>
                </div>
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">⚠️ Risk Factors:</h4>
                  <ul className="space-y-1">
                    {fallRisk.risk_factors.map((f, i) => (
                      <li key={i} className="text-sm text-red-600 flex items-center gap-2">
                        <span>•</span>{f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">✅ Recommendations:</h4>
                  <ul className="space-y-1">
                    {fallRisk.recommendations.map((r, i) => (
                      <li key={i} className="text-sm text-green-700 flex items-center gap-2">
                        <span>→</span>{r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            {!fallRisk && (
              <div className="bg-white rounded-xl shadow p-6 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <div className="text-6xl mb-4">🔮</div>
                  <p className="text-lg">Fill in the vitals form and click Run Assessment to see predictions</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* CHATBOT TAB */}
        {activeTab === 'chatbot' && (
          <div className="bg-white rounded-xl shadow flex flex-col" style={{height: '70vh'}}>
            <div className="px-6 py-4 border-b bg-gradient-to-r from-indigo-600 to-purple-600 rounded-t-xl">
              <h3 className="text-lg font-bold text-white">🤖 CareBot — AI Caregiver Assistant</h3>
              <p className="text-indigo-200 text-sm">Powered by LLaMA 3 via Groq</p>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {chatMessages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-2xl px-4 py-3 rounded-2xl text-sm ${
                    m.role === 'user'
                      ? 'bg-indigo-600 text-white rounded-br-sm'
                      : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                  }`}>
                    {m.role === 'assistant' && <span className="font-bold text-indigo-600 block mb-1">🤖 CareBot</span>}
                    <p className="whitespace-pre-wrap">{m.text}</p>
                  </div>
                </div>
              ))}
              {chatLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-bl-sm">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay:'0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay:'0.2s'}}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="p-4 border-t">
              <div className="flex gap-3">
                <input
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendChat()}
                  placeholder="Ask about patient care, documentation, medications..."
                  className="flex-1 px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
                <button onClick={sendChat} disabled={chatLoading}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:bg-gray-300 font-medium text-sm">
                  Send
                </button>
              </div>
              <div className="flex gap-2 mt-2 flex-wrap">
                {['How to handle dementia patient refusing medication?', 'Fall prevention tips for Parkinson\'s patients', 'What should I document after a fall?'].map(q => (
                  <button key={q} onClick={() => { setChatInput(q); }}
                    className="text-xs px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100">
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AnalyticsDashboard;
