# NeuroBuddy AI Dashboard

NeuroBuddy AI is a fully functional, production-ready learning platform designed for neurodiverse learners. It features interactive learning paths, cognitive games, conversational AI tutoring, and advanced analytics dashboards to track progress and offer actionable insights.

This project is built using modern web development practices and cutting-edge Google AI platforms.

## 🚀 Tech Stack

- **Framework:** Next.js (Version 15) using the modern App Router (`src/app`). Built with React 19.
- **Language:** TypeScript.
- **Styling:** Tailwind CSS with `tailwindcss-animate` for dynamic effects.
- **UI Components:** Radix UI primitives configured via `shadcn/ui` design system.
- **AI Integration:** Firebase Genkit utilizing the `@genkit-ai/google-genai` SDK and the `gemini-2.5-flash` model. OpenAI is also supported for advanced operations natively or via Genkit.
- **Data Visualization:** Recharts for dynamic and aesthetic performance tracking charts.
- **Hosting & Backend:** Firebase App Hosting and standard Firebase SDKs. Form handling via React Hook Form with Zod validation.

## 📂 Project Structure

```text
├── .env                  # Environment Variables
├── apphosting.yaml       # Firebase App Hosting Configuration
├── components.json       # shadcn/ui Component Configuration
├── next.config.ts        # Next.js Application Settings
├── package.json          # Project Dependencies and Scripts
├── tailwind.config.ts    # Tailwind CSS Styling Tokens
└── src/                  # Main Source Code Directory
    ├── ai/               # AI Capabilities & Genkit Configuration
    │   ├── dev.ts        # Genkit development server entrypoint
    │   ├── genkit.ts     # Core Genkit initialization and plugins
    │   └── flows/        # Defined AI workflow logic
    ├── app/              # Next.js 15 App Router Routes
    │   ├── (protected)/  # Dashboard and Auth-required Routes
    │   ├── (public)/     # Public-facing Routes (e.g., about, pricing)
    │   ├── api/          # Serverless API Endpoints
    │   ├── saas-demo/    # Demo environments
    │   ├── layout.tsx    # Root layout template
    │   └── page.tsx      # Main Landing Page Entrypoint
    ├── components/       # Reusable React UI Components
    │   ├── AITutor.tsx   # AI-powered interactive tutoring interface
    │   ├── analytics/    # Data visualizers (ChartComponent, InsightsPanel)
    │   ├── auth/         # Authentication and login components
    │   ├── landing/      # Public landing page sections (Hero, Features, Navbar)
    │   └── ui/           # Radix/shadcn design system components (buttons, calendar, dialogs)
    ├── hooks/            # Custom React Hooks
    └── lib/              # Utility Functions (e.g., class merging (`cn`), API helpers)
```

## 🛠️ Getting Started

### 1. Prerequisites
Ensure you have **Node.js (v20+)** installed on your system. 

### 2. Installation
Install the project dependencies using npm:

```bash
npm install
```

### 3. Environment Setup
Create a `.env` file based on `.env.example` in the root of the project and populate it with your valid API keys:
- `GOOGLE_GENAI_API_KEY`: Your key for Google Gemini models via Genkit.
- `OPENAI_API_KEY`: Your key if using OpenAI fallbacks.
- `FIREBASE_*`: Your Firebase project credentials.

### 4. Running the Development Server
To start the Next.js development server on `http://localhost:3000`:

```bash
npm run dev
```

### 5. Running the AI (Genkit) Developer UI
To preview, run, and trace your defined AI workflows locally via the Genkit Developer UI:

```bash
npm run genkit:dev
```

## ✨ Core Features

- **Dynamic Landing Page:** Rich, high-conversion landing page structured in `src/components/landing`.
- **AI Tutor Interface:** An interactive assistant using Google's Gemini Flash model to answer queries securely.
- **Analytics Dashboard:** Visualizing real-time progress, insights, and cognitive metrics with Recharts and customized Stat Cards.
- **TypeScript & Zod:** Type-strict development environment ensuring stable application data. 

## 🧪 Commands

- `npm run dev` - Starts the development server.
- `npm run build` - Creates an optimized production build.
- `npm run start` - Starts the Next.js production server.
- `npm run lint` - Runs ESLint to check for code issues.
- `npm run typecheck` - Compiles TypeScript to check for type errors.
- `npm run genkit:dev` - Starts the Genkit UI environment.

## 🤝 Contributing

Contributions to the codebase are managed via Pull Requests. Always run `npm run typecheck` and `npm run lint` before committing your changes.
