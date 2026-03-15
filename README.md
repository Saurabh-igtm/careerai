# AI Career Predictor

A full-stack web application that discovers your ideal career path using AI-powered rule-based logic.

## Tech Stack
- **Frontend:** React (Vite), TypeScript, Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Express, CORS

## Features
- **Modern Dashboard:** Clean and responsive UI.
- **Career Quiz:** Multi-step skill and interest evaluation.
- **AI Prediction:** Real-time analysis on the backend.
- **Roadmaps:** Step-by-step guides for each predicted career.

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Setup

1. **Clone the project** (or navigate to the directory)

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   node server.js
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Prediction Logic
The application uses a weighted skill-matching algorithm. It evaluates your scores in 13 key areas (Logic, Coding, Design, Creativity, etc.) against pre-defined career profiles to find your top matches.
