import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

const LOGO_URL = "/care-home-health-logo.png";

function ModuleDetail() {
  const { moduleId } = useParams();
  const navigate = useNavigate();

  const [moduleData, setModuleData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchModule = async () => {
      setLoading(true);
      setErrMsg("");

      try {
        const res = await api.get(`/training/modules/${moduleId}`);
        if (isMounted) setModuleData(res.data);
      } catch (err) {
        const status = err?.response?.status;

        if (status === 401) {
          localStorage.removeItem("authToken");
          navigate("/login");
          return;
        }

        setErrMsg(err?.response?.data?.error || "Failed to load module.");
        setModuleData(null);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchModule();
    return () => {
      isMounted = false;
    };
  }, [moduleId, navigate]);

  const handleStartTraining = () => navigate(`/training/${moduleId}`);
  const handleBackToDashboard = () => navigate("/dashboard");

  const content = useMemo(() => {
    const title = moduleData?.title?.en;

    const contentMap = {
      "Welcome to Care Home Health": {
        overview:
          "Learn about Care Home Health's mission, values, and the important role you play as a caregiver in our community.",
        sections: [
          {
            title: "Our Story",
            icon: "📖",
            content:
              "Care Home Health was founded with a simple yet powerful vision: to provide compassionate, culturally sensitive home health care to our community...",
          },
          {
            title: "Our Mission",
            icon: "🎯",
            content:
              "We are committed to delivering exceptional home health care services that honor the dignity, independence, and cultural values of every individual we serve...",
          },
          {
            title: "Core Values",
            icon: "⭐",
            content:
              "Compassion: Genuine care and understanding.\n\nExcellence: Highest standards.\n\nIntegrity: Trust through honesty.\n\nCultural Respect: Honor diverse backgrounds.",
          },
          {
            title: "Your Role as a Caregiver",
            icon: "👨‍⚕️",
            content:
              "You are the heart of our mission—providing physical care, emotional support, companionship, and dignity every day.",
          },
        ],
        keyTakeaways: [
          "Understand Care Home Health's mission",
          "Embrace compassion, excellence, integrity, cultural respect",
          "Recognize your impact on clients and families",
          "Commit to dignified, respectful care",
        ],
      },

      "Documentation & AxisCare": {
        overview:
          "Master proper documentation and learn to use AxisCare effectively.",
        sections: [
          {
            title: "Why Documentation Matters",
            icon: "📝",
            content:
              "Documentation supports communication, legal compliance, continuity of care, and quality assurance.",
          },
          {
            title: "The Golden Rule",
            icon: "⚠️",
            content:
              '"If it wasn\'t documented, it wasn\'t done." Complete and accurate documentation protects everyone.',
          },
          {
            title: "Using AxisCare",
            icon: "💻",
            content:
              "Clock in/out, record tasks, observations, vitals, changes in condition, and communicate with supervisors.",
          },
          {
            title: "Best Practices",
            icon: "✅",
            content:
              "Document in real-time, stay objective, use proper terms, never alter records, and review before submit.",
          },
        ],
        keyTakeaways: [
          "Documentation is required and protective",
          "Use AxisCare correctly",
          "Be accurate, timely, objective",
        ],
      },

      "Communication Skills": {
        overview:
          "Learn communication strategies for clients, families, and your care team.",
        sections: [
          {
            title: "Verbal Communication",
            icon: "🗣️",
            content:
              "Speak clearly, keep a calm tone, allow time for responses, and rephrase if needed.",
          },
          {
            title: "Non-Verbal Communication",
            icon: "👁️",
            content:
              "Use respectful eye contact, open posture, appropriate personal space, and kind facial expressions.",
          },
          {
            title: "Communication Barriers",
            icon: "🚧",
            content:
              "Adapt for hearing loss, cognitive impairment, language differences, and speech difficulties with dignity.",
          },
          {
            title: "When to Escalate",
            icon: "📞",
            content:
              "Report sudden condition changes, safety hazards, medication issues, or any uncertainty to your supervisor.",
          },
        ],
        keyTakeaways: [
          "Use verbal + non-verbal skills",
          "Handle barriers respectfully",
          "Escalate concerns appropriately",
        ],
      },

      "Safety & Infection Control": {
        overview:
          "Protect yourself and clients with safety and infection control best practices.",
        sections: [
          {
            title: "Hand Hygiene",
            icon: "🧼",
            content:
              "Wash hands before/after client contact, before food/meds, after restroom, after bodily fluids.",
          },
          {
            title: "PPE",
            icon: "🧤",
            content:
              "Use gloves, masks, gowns, eye protection when required; learn safe donning/doffing.",
          },
          {
            title: "Fall Prevention",
            icon: "⚠️",
            content:
              "Remove hazards, keep pathways clear, ensure lighting, use assistive devices correctly.",
          },
          {
            title: "Emergency Procedures",
            icon: "🚨",
            content:
              "Know when to call 911 and how to respond to falls, chest pain, choking, breathing difficulty, etc.",
          },
        ],
        keyTakeaways: [
          "Use hygiene + PPE correctly",
          "Prevent falls proactively",
          "Know emergency basics",
        ],
      },
    };

    return (
      contentMap[title] || {
        overview:
          moduleData?.description?.en ||
          "Learn important caregiving skills and knowledge.",
        sections: [
          {
            title: "Overview",
            icon: "📚",
            content:
              moduleData?.description?.en ||
              "This module provides essential training for caregivers.",
          },
        ],
        keyTakeaways: [
          "Complete this module to enhance your caregiving skills",
          "Apply what you learn in daily care activities",
        ],
      }
    );
  }, [moduleData]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  if (errMsg) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow text-center max-w-md">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Error</h2>
          <p className="text-gray-600 mb-6">{errMsg}</p>
          <button
            onClick={handleBackToDashboard}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!moduleData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Module not found
          </h2>
          <button
            onClick={handleBackToDashboard}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="bg-white shadow-md">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <button
            onClick={handleBackToDashboard}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Dashboard
          </button>

          <div className="flex justify-center py-6">
            <img
              src={LOGO_URL}
              alt="Care Home Health Logo"
              className="h-32 w-auto object-contain"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {moduleData?.title?.en}
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                {content.overview}
              </p>
            </div>

            {moduleData.isRequired && (
              <span className="ml-6 px-4 py-2 bg-red-100 text-red-700 text-sm font-semibold rounded-full whitespace-nowrap">
                REQUIRED
              </span>
            )}
          </div>

          {moduleData.progress && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-green-800 font-semibold">
                  {moduleData.progress.status === "completed"
                    ? "✓ Completed"
                    : "In Progress"}
                </span>
                {moduleData.progress.score != null && (
                  <span className="text-green-700">
                    Score: {moduleData.progress.score}%
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6 mb-8">
          {content.sections.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow"
            >
              <div className="flex items-start">
                <div className="text-5xl mr-6 flex-shrink-0">{section.icon}</div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {section.title}
                  </h2>
                  <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
                    {section.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-2xl shadow-xl p-8 text-white mb-8">
          <h2 className="text-3xl font-bold mb-6">Key Takeaways</h2>
          <ul className="space-y-3">
            {content.keyTakeaways.map((t, idx) => (
              <li key={idx} className="flex items-start">
                <span className="mr-3">✓</span>
                <span className="text-lg">{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center gap-6">
          <button
            onClick={handleBackToDashboard}
            className="px-8 py-4 bg-gray-600 text-white font-semibold rounded-xl hover:bg-gray-700 transition-colors shadow-lg text-lg"
          >
            Back to Dashboard
          </button>
          <button
            onClick={handleStartTraining}
            className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-700 text-white font-semibold rounded-xl hover:from-cyan-700 hover:to-blue-800 transition-all shadow-lg text-lg flex items-center"
          >
            {moduleData.progress?.status === "completed"
              ? "Review Module"
              : "Start Training"}
            <span className="ml-2">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModuleDetail;