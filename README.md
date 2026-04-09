# 🚀 BuildIt — AI-Powered Web App Builder

BuildIt is an elite, full-stack AI website builder that transforms natural language prompts into stunning, premium, production-ready web applications. Built with the MERN stack and powered by Google's Gemini AI, BuildIt acts as a world-class UI/UX engineer right in your browser.

## ✨ Key Features

- **Brain-to-Browser AI Generation**: Uses Gemini to instantly scaffold stunning websites with HTML, CSS, and JS all in one optimized bundle.
- **Premium Design Enforcement**: The AI prompt is heavily engineered to enforce modern aesthetics (like Apple, Stripe, Linear), including glassmorphism, glowing gradients, responsive layouts, and fluid animations.
- **Live Interactive Preview**: Instantly view generated code in a sandboxed iframe.
- **Responsive Testing Controls**: One-click toggles to preview your generated site on Desktop, Tablet, and Mobile views alongside a true Full-Screen mode.
- **Community Hub**: A built-in community page where users can publish their projects, letting others view and get inspired by public applications.
- **Code Editor**: Integrated code editor to view and manually tweak the AI-generated source code.
- **Authentication**: Secure JWT-based user authentication system.

## 🛠️ Tech Stack & Ecosystem

**Frontend (Client)**
- **Framework**: React.js (Vite)
- **Styling**: Vanilla CSS, Flexbox, CSS Grid, Custom properties for Theming
- **State Management**: React Hooks & Context API
- **Routing**: React Router DOM (v6)
- **Animations**: Lenis (Smooth Scrolling), CSS `@keyframes`
- **Editor**: Code highlighting for the built-in code editor
- **Network**: Axios for API calls

**Backend (Server)**
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB via Mongoose ODM
- **Authentication**: Custom JWT (JSON Web Tokens) Implementation & bcryptjs
- **AI Integration**: Google GenAI SDK (`@google/genai`)

## 🏗️ System Architecture

The application operates on a modern decoupled client-server architecture. Below is a high-level visual representation of how the system interacts:

```mermaid
graph TD
    subgraph Client ["Frontend (React SPA)"]
        UI["UI Components & Layout"]
        AuthCtx["Auth Context"]
        Editor["Code Editor"]
        Preview["Live Sandboxed Iframe"]
    end

    subgraph Backend ["Backend (Node/Express API)"]
        Middleware["JWT Auth Middleware"]
        AuthAPI["Auth Routes (/api/auth)"]
        ProjectAPI["Project Routes (/api/projects)"]
        GenAPI["AI Generation Routes (/api/generate)"]
    end

    subgraph External ["External Services"]
        DB[("MongoDB Atlas")]
        Gemini["Google Gemini 2.0 API"]
    end

    %% Client Interactions
    UI --> AuthCtx
    UI <--> Editor
    UI --> Preview
    
    %% API Requests
    AuthCtx <-->|Login/Tokens| AuthAPI
    UI <-->|CRUD + HTTP| Middleware
    Middleware --> ProjectAPI
    Middleware --> GenAPI

    %% Backend to External
    AuthAPI <--> DB
    ProjectAPI <--> DB
    GenAPI <--> DB
    GenAPI <-->|Prompts & Tokens| Gemini
```

## 🔌 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` — Register a new user
- `POST /login` — Login and receive an HTTP-only JWT token
- `GET /me` — Returns the currently authenticated user session

### Projects (`/api/projects`)
- `GET /community` — Fetch all published/public projects across the platform
- `GET /` — Fetch all projects belonging to the logged-in user
- `POST /` — Create a new empty project
- `GET /:id` — Get a specific project by ID (validates ownership or public status)
- `PUT /:id` — Update project metadata (title, etc.)
- `DELETE /:id` — Delete a project permanently
- `PATCH /:id/publish` — Toggle the visibility of a project to public

### AI Generation (`/api/generate`)
- `POST /:projectId` — Sends the project's chat history + the new user prompt to the Gemini model, receives the code, updates the project document with a new version, and returns the generated UI.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas connection URI
- Google Gemini API Key

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Prashun-Mishra/BuildIt--AI-powered-Web-App-Builder.git
   cd BuildIt--AI-powered-Web-App-Builder
   ```

2. **Install Server Dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install Client Dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Setup**
   Create a `.env` file in the `server` directory with your secrets:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_cluster_url
   JWT_SECRET=your_super_secret_jwt_key
   GEMINI_API_KEY=your_gemini_api_key
   ```

5. **Run the Application**
   - Start the backend (from `/server`): `node server.js`
   - Start the frontend (from `/client`): `npm run dev`

## 🌍 Production Deployment (Recruiter Ready)

Best setup:
- `client` on **Vercel** (fast global CDN + HTTPS)
- `server` on **Render** (easy Node API hosting + env secrets)

### 1) Deploy Backend on Render

Create a new **Web Service** from this repo with:
- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`

Set environment variables in Render:
- `PORT=5000`
- `MONGODB_URI=<your-atlas-uri>`
- `JWT_SECRET=<long-random-secret>`
- `JWT_EXPIRES_IN=7d`
- `GEMINI_API_KEY=<your-google-api-key>`
- `CLIENT_URLS=https://<your-vercel-domain>`

After deploy, copy backend URL:
- `https://<your-backend>.onrender.com`

### 2) Deploy Frontend on Vercel

Create a new Vercel project from this same repo:
- Root directory: `client`
- Build command: `npm run build`
- Output directory: `dist`

Set Vercel env variable:
- `VITE_API_BASE_URL=https://<your-backend>.onrender.com/api`

Redeploy frontend after setting env var.

### 3) Final CORS Update

After Vercel gives your final URL, ensure Render `CLIENT_URLS` includes it, for example:
- `CLIENT_URLS=https://buildit-ai-powered-web-app-builder.vercel.app`

### 4) Share With Recruiters

Share:
- Vercel URL (live app)
- GitHub repo URL
- Optional 60-90 second Loom demo for extra impact

---
*Built with passion by Prashun Mishra.*
