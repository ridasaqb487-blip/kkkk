# Vitality - AI-Powered Fitness Tracker

Vitality is a modern, high-performance fitness tracking application built with React, Tailwind CSS, and Google's Gemini AI. It helps users monitor their physiological data, log workouts, set ambitious goals, and receive personalized coaching insights.

## Features

- **Personalized Dashboard**: Real-time overview of steps, calories, water intake, and active minutes with interactive Recharts visualizations.
- **AI Health Coach**: Integrated Gemini AI that provides scientific health advice, workout optimizations, and motivational coaching based on user activity.
- **Comprehensive Workout Logs**: Detailed history of physical activities including duration, intensity, and location.
- **Smarter Goal Setting**: Visual progress tracking for weight, activity, and nutrition goals.
- **Premium Design**: A polished, responsive interface using Framer Motion for fluid transitions and a cohesive "Clean Utility" aesthetic.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS 4, Lucide Icons
- **Animations**: Framer Motion (motion/react)
- **Charts**: Recharts
- **AI**: @google/genai (Gemini 1.5 Flash)

## Setup

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   Create a `.env` file based on `.env.example` and add your `GEMINI_API_KEY`.
4. Run the development server:
   ```bash
   npm run dev
   ```

## License

SPDX-License-Identifier: Apache-2.0
