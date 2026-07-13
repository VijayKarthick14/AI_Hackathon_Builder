# 🚀 AI Hackathon Builder

> **An AI-powered full-stack platform that transforms hackathon ideas into complete project plans using multiple AI agents.**

AI Hackathon Builder helps students, developers, and hackathon teams quickly convert an idea into a structured software project by generating requirements, software architecture, development planning, and AI-based project evaluation.

---

# ✨ Features

- 🔐 JWT Authentication
- 👤 User Registration & Login
- 🏆 Hackathon Management
- 🤖 AI-Powered Project Planning
- 📋 Requirement Generation
- 🏗️ Software Architecture Generation
- 📅 Development Roadmap Generation
- 📊 AI Project Evaluation (Judge Agent)
- 📜 AI Analysis History
- 🖥️ Modern React Dashboard
- 📱 Responsive UI
- 🌙 Dark Mode Ready

---

# 🤖 AI Agents

## 1️⃣ Requirement Agent

Analyzes the project idea and generates:

- Project Overview
- Problem Statement
- Key Features
- Functional Modules
- Technology Stack
- Development Complexity
- Estimated Timeline

---

## 2️⃣ Architecture Agent

Designs the complete software architecture.

Generates:

- Overall System Architecture
- Frontend Architecture
- Backend Architecture
- Database Design
- API Endpoints
- Folder Structure
- Deployment Architecture
- Scalability Suggestions

---

## 3️⃣ Planning Agent

Creates a complete execution plan.

Generates:

- Development Roadmap
- Sprint Planning
- Team Roles
- Timeline
- Milestones
- Risks
- Risk Mitigation
- README Structure
- Demo Plan

---

## 4️⃣ Judge Agent

Evaluates the generated project.

Provides:

- Innovation Score
- Technical Complexity
- Feasibility
- Scalability
- Resume Score
- Hackathon Winning Potential
- Suggestions for Improvement

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- Material UI
- React Router
- Axios
- React Markdown

## Backend

- FastAPI
- SQLAlchemy
- SQLite
- JWT Authentication
- Pydantic
- Uvicorn

## AI

- Ollama
- Llama 3

## Database

- SQLite

---

# 📁 Project Structure

```text
AI_Hackathon_Builder/

├── backend/
│   ├── app/
│   │   ├── agents/
│   │   ├── api/
│   │   ├── database/
│   │   ├── dependencies/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── utils/
│   │   └── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── context/
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

## 1. Clone the Repository

```bash
git clone https://github.com/your-username/AI_Hackathon_Builder.git

cd AI_Hackathon_Builder
```

---

## 2. Backend Setup

```bash
cd backend

python -m venv venv
```

### Activate Virtual Environment

#### Windows

```bash
venv\Scripts\activate
```

#### Linux / macOS

```bash
source venv/bin/activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run the backend

```bash
python -m uvicorn app.main:app --reload
```

Backend URL

```
http://127.0.0.1:8000
```

Swagger Documentation

```
http://127.0.0.1:8000/docs
```

---

## 3. Frontend Setup

```bash
cd frontend

npm install
```

Run the frontend

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

## 4. Ollama Setup

Install Ollama.

Pull the Llama 3 model.

```bash
ollama pull llama3
```

Run Ollama.

```bash
ollama serve
```

---

# 🔗 API Endpoints

## Authentication

```
POST /users/register

POST /users/login

GET /users/me
```

## Hackathons

```
GET    /hackathons

POST   /hackathons

PUT    /hackathons/{id}

DELETE /hackathons/{id}
```

## AI Agents

```
POST /ai/requirements

POST /architecture/generate

POST /ai/planning

POST /evaluation/generate
```

## Analysis

```
GET /analysis

DELETE /analysis/{id}
```

---

# 📸 Screenshots

Add screenshots after completing the UI.

Example:

- Login Page
- Dashboard
- Hackathon Management
- AI Workspace
- History Page

---

# 🌟 Future Enhancements

- PostgreSQL Support
- Docker Deployment
- Kubernetes Deployment
- Team Collaboration
- Multi-LLM Support
- GitHub Repository Integration
- AI Code Generation
- Presentation Generator
- PDF Export
- Cloud Deployment (AWS/Azure)

---

# 🎯 Why AI Hackathon Builder?

Planning a hackathon project often takes significant time before development even begins. AI Hackathon Builder accelerates this process by automatically generating structured requirements, software architecture, development plans, and project evaluations using specialized AI agents. This allows teams to focus on implementation and innovation instead of spending hours on documentation and planning.

---

# 👨‍💻 Author

**Vijay Karthick P**

- 🎓 B.Tech Information Technology
- 💡 Passionate about Artificial Intelligence, Full-Stack Development, and Software Engineering

---

# 📄 License

This project is licensed under the **MIT License**.

---

## ⭐ Support

If you found this project helpful, consider giving it a **⭐ Star** on GitHub!
