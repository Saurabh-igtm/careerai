const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const careerProfiles = [
  {
    career: "Software Engineer",
    description: "Builds and maintains software systems and applications.",
    skills: ["logic", "coding", "problem_solving"],
    roadmap: ["Learn Data Structures & Algorithms", "Master a language like Python or JavaScript", "Build personal projects", "Learn Cloud Computing (AWS/Azure)"]
  },
  {
    career: "Data Scientist",
    description: "Analyzes complex data to help organizations make better decisions.",
    skills: ["math", "analysis", "logic"],
    roadmap: ["Learn Statistics & Probability", "Master Python and libraries like Pandas/Scikit-learn", "Understand Machine Learning models", "Learn SQL & Data Visualization"]
  },
  {
    career: "UI/UX Designer",
    description: "Focuses on the visual and interactive aspects of products to ensure a great user experience.",
    skills: ["creativity", "design", "empathy"],
    roadmap: ["Learn Design Principles", "Master tools like Figma or Adobe XD", "Study User Research methodologies", "Build a strong portfolio"]
  },
  {
    career: "Digital Marketer",
    description: "Uses digital channels to promote products and brands to consumers.",
    skills: ["writing", "creativity", "trends"],
    roadmap: ["Learn SEO & Content Marketing", "Understand Social Media Ads", "Master Google Analytics", "Work on Branding projects"]
  },
  {
    career: "Product Manager",
    description: "Bridges the gap between business, design, and tech to deliver successful products.",
    skills: ["leadership", "communication", "strategy"],
    roadmap: ["Understand Agile & Scrum", "Learn Product Discovery techniques", "Master Stakeholder Management", "Get comfortable with Data Analytics"]
  }
];

const toValidScore = (value) => {
  if (typeof value !== 'number' && typeof value !== 'string') return 0;
  if (typeof value === 'string' && value.trim() === '') return 0;
  const num = Number(value);
  return Number.isFinite(num) ? Math.min(10, Math.max(0, num)) : 0;
};

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/predict', (req, res) => {
  const scores = req.body?.scores; // scores is an object { logic: 8, coding: 9, ... }

  if (!scores || typeof scores !== 'object' || Array.isArray(scores)) {
    return res.status(400).json({ error: "Scores must be a non-null plain object" });
  }

  // Calculate match for each career
  const results = careerProfiles.map(profile => {
    let totalScore = 0;
    profile.skills.forEach(skill => {
      totalScore += toValidScore(scores[skill]);
    });
    const matchPercentage = Math.round((totalScore / (profile.skills.length * 10)) * 100);
    return { ...profile, matchPercentage };
  });

  // Sort by match percentage and take top 3
  const topMatches = results.sort((a, b) => b.matchPercentage - a.matchPercentage).slice(0, 3);

  res.json({ predictions: topMatches });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
