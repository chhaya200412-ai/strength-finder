import { useState } from "react";
import { questions } from "./questions";
import Confetti from "react-confetti";

export default function App() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showConfetti, setShowConfetti] = useState(false);

  const total = questions.length;
  const current = questions[step];

  const handleAnswer = (score) => {
    const updated = { ...answers, [current.id]: score };
    setAnswers(updated);

    if (step + 1 < total) {
      setStep(step + 1);
    } else {
      setShowConfetti(true);
      setStep("result");
    }
  };

  const calculateStrength = () => {
    const scores = { self: 0, ei: 0, growth: 0, resilience: 0, influence: 0 };

    questions.forEach((q) => {
      scores[q.type] += Number(answers[q.id] || 0);
    });

    const top = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];

    const profiles = {
      self: {
        title: "🦉 The Self-Aware Owl",
        description:
          "You possess deep clarity about your emotions, values, and patterns. You observe before reacting, making you naturally reflective and grounded.",
        traits: [
          "Emotionally aware",
          "Calm under pressure",
          "Reflective decision-maker",
          "Authentic and honest with yourself",
        ],
        growth: [
          "Share your insights more openly with others",
          "Avoid overthinking by setting action deadlines",
        ],
        roles: ["Mentor", "Strategist", "Analyst"],
      },

      ei: {
        title: "🐬 The Empathic Dolphin",
        description:
          "You connect deeply with people and create trust effortlessly. Others feel heard, understood, and supported when they’re around you.",
        traits: [
          "High emotional intelligence",
          "Great listener",
          "Warm and approachable",
          "Strong relationship-builder",
        ],
        growth: [
          "Set emotional boundaries to avoid burnout",
          "Express your own needs openly",
        ],
        roles: ["Counselor", "Coach", "Team Support Lead"],
      },

      growth: {
        title: "🦅 The Growth Falcon",
        description:
          "You are driven by improvement. You’re always learning, leveling up, and challenging your own limits — a natural high-achiever.",
        traits: [
          "Ambitious and focused",
          "Curious and fast learner",
          "Goal-oriented",
          "Future-focused mindset",
        ],
        growth: [
          "Celebrate small wins instead of chasing the next goal",
          "Practice patience when progress slows",
        ],
        roles: ["Leader", "Innovator", "Entrepreneur"],
      },

      resilience: {
        title: "🦁 The Resilient Lion",
        description:
          "You remain strong, steady, and courageous even when life gets difficult. Setbacks do not break you — they make you stronger.",
        traits: [
          "Courageous in adversity",
          "Positive mindset",
          "Quick recovery after challenges",
          "Strong emotional backbone",
        ],
        growth: [
          "Ask for help when needed — strength is not isolation",
          "Take rest seriously to avoid burnout",
        ],
        roles: ["Crisis Manager", "Motivator", "Protector"],
      },

      influence: {
        title: "🐺 The Inspiring Wolf",
        description:
          "You naturally inspire, influence, and mobilize others. People follow your energy, confidence, and vision.",
        traits: [
          "Strong communicator",
          "Leadership presence",
          "Persuasive and confident",
          "Motivates others easily",
        ],
        growth: [
          "Listen as much as you speak",
          "Be mindful of overpowering quieter voices",
        ],
        roles: ["Team Leader", "Public Speaker", "Community Builder"],
      },
    };

    return profiles[top];
  };

  // ⭐ START SCREEN
  if (!started) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-400 to-blue-400 p-4">
        <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-xl text-center animate-fadeIn">
          <h1 className="text-3xl font-bold text-purple-700 mb-4 animate-slideUp">
            Discover Your Core Strengths ✨
          </h1>

          <p className="text-gray-600 mb-8 animate-slideUp">
            A quick 15-question assessment to reveal your dominant strengths.
          </p>

          <button
            onClick={() => setStarted(true)}
            className="px-8 py-4 bg-purple-600 text-white rounded-2xl 
            text-lg font-semibold shadow-lg hover:bg-purple-700 
            hover:scale-105 transition animate-pop"
          >
            Start Quiz 🚀
          </button>
        </div>
      </div>
    );
  }

  // ⭐ RESULT SCREEN
  if (step === "result") {
    const result = calculateStrength();

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-300 to-yellow-300 p-6 text-center animate-fadeIn">

        {showConfetti && <Confetti />}

        <h1 className="text-3xl font-extrabold text-white drop-shadow mb-4 animate-slideUp">
          🎉 Your Strength Profile 🎉
        </h1>

        <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-xl text-left animate-slideUp">
          <h2 className="text-2xl font-bold mb-2">{result.title}</h2>

          <p className="text-gray-700 mb-6">{result.description}</p>

          <h3 className="font-semibold text-purple-600 mb-2">Key Traits:</h3>
          <ul className="list-disc list-inside text-gray-700 mb-4">
            {result.traits.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>

          <h3 className="font-semibold text-purple-600 mb-2">Growth Suggestions:</h3>
          <ul className="list-disc list-inside text-gray-700 mb-4">
            {result.growth.map((g, i) => (
              <li key={i}>{g}</li>
            ))}
          </ul>

          <h3 className="font-semibold text-purple-600 mb-2">You Thrive In Roles Like:</h3>
          <p className="text-gray-700 mb-6">{result.roles.join(", ")}</p>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="mt-6 bg-white px-6 py-3 rounded-xl text-lg 
          font-semibold shadow hover:scale-105 transition"
        >
          Restart Quiz 🔄
        </button>
      </div>
    );
  }

  // ⭐ QUIZ SCREEN
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-300 to-purple-400 p-4 animate-fadeIn">
      <div className="bg-white w-full max-w-xl p-8 rounded-3xl shadow-2xl animate-slideUp">

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
          <div
            className="bg-purple-500 h-3 rounded-full transition-all"
            style={{ width: `${((step + 1) / total) * 100}%` }}
          />
        </div>

        <h1 className="text-xl font-bold text-purple-700 mb-2 animate-slideUp">
          Question {step + 1} of {total}
        </h1>

        <p className="text-lg font-medium mb-6 animate-slideUp">
          {current.text}
        </p>

        <div className="flex justify-between mt-4 animate-slideUp">
          {[1, 2, 3, 4, 5].map((score) => (
            <button
              key={score}
              onClick={() => handleAnswer(score)}
              className="px-4 py-3 bg-purple-500 text-white rounded-xl 
              hover:bg-purple-600 hover:scale-110 transition shadow-md animate-pop"
            >
              {score}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}


