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

## 🛠️ Tech Stack

**Frontend**
- **Framework**: React.js (Vite)
- **Styling**: Vanilla CSS with custom CSS variable theming, flexbox/grid
- **Routing**: React Router DOM (v6)
- **Animations**: Lenis (Smooth Scrolling)

**Backend**
- **Runtime**: Node.js & Express.js
- **Database**: MongoDB via Mongoose
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs
- **AI Integration**: Google GenAI SDK (`@google/genai`)

## 🏗️ System Architecture

The application operates on a modern decoupled client-server architecture:
- **Client**: A React SPA that handles UI state, authentication cookies, generation loaders, and the builder environment layout.
- **Server**: An Express REST API that handles user sessions, project CRUD, and serves as the secure backend intermediary for the Gemini API.
- **Database**: MongoDB stores User profiles, Projects (storing visibility states `isPublic`), and an array of Code Versions/Chat History per project.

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

---
*Built with passion by Prashun Mishra.*
