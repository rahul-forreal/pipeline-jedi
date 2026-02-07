# 🚀 Pipeline Jedi  
### AI Powered Generative DevOps Command Center

Pipeline Jedi transforms traditional DevOps dashboards into an intelligent, adaptive interface powered by Generative UI. Instead of navigating multiple static dashboards, engineers interact using natural language while AI dynamically renders the appropriate interface components.

---

## ✨ Overview

Modern DevOps tools often require navigating complex workflows, monitoring multiple dashboards, and switching between tools to perform routine operations. Pipeline Jedi simplifies this process by introducing a conversational, AI driven interface that dynamically adapts to user intent.

Inspired by Tambo’s Generative UI architecture, the application demonstrates how AI can orchestrate UI composition by selecting and rendering React components in real time.

---

## 🎯 Problem Statement

DevOps dashboards are:

- Complex and difficult to navigate  
- Workflow heavy and time consuming  
- Static and not context aware  
- Challenging for rapid debugging and monitoring  

Pipeline Jedi solves this by enabling:

- Natural language DevOps interaction  
- Adaptive UI rendering  
- Faster debugging workflows  
- Reduced operational complexity  

---

## 🧠 Key Features

### 🤖 Natural Language DevOps Control
Users can interact using commands like:

- Show failing builds  
- Display deployment logs  
- Monitor pipeline health  
- Deploy stable version  

---

### ⚡ Generative UI
The interface dynamically renders components based on AI detected intent instead of predefined navigation.

---

### 📊 DevOps Dashboard Modules

- Pipeline Status Monitoring  
- Build History Visualization  
- Failure Log Viewer  
- Deployment Controls  
- Performance Metrics Dashboard  

---

### 🧩 Component Registry Architecture
UI components are dynamically selected from a registry and injected into the interface during runtime.

---

## 🏗️ Architecture

```
User Input
    ↓
AI Intent Detection
    ↓
Component Registry Mapping
    ↓
Dynamic UI Rendering
```

---

## 🛠️ Tech Stack

### Frontend
- React  
- Vite  
- TailwindCSS  
- Recharts  

### AI Integration
- OpenAI API for intent detection  

### Generative UI Design
- Tambo inspired component orchestration architecture  

---

## 📂 Project Structure

```
src
 ├ components
 │   ├ PipelineStatusCard.jsx
 │   ├ BuildHistoryTable.jsx
 │   ├ LogViewerPanel.jsx
 │   ├ MetricsChart.jsx
 │   ├ DeployControl.jsx
 │   ├ ChatMessage.jsx
 │
 ├ tambo
 │   ├ registry.js
 │   ├ aiRouter.js
 │   ├ TamboRenderer.jsx
 │
 ├ data
 │   ├ mockData.js
 │
 ├ App.jsx
 ├ main.jsx
 └ index.css
```

---

## 🚀 Getting Started

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/pipeline-jedi.git
cd pipeline-jedi
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Setup Environment Variables

Create `.env` file:

```
VITE_OPENAI_API_KEY=your_openai_key_here
```

---

### 4️⃣ Run Application

```bash
npm run dev
```

---

## 🎬 Example Commands

Try interacting with:

```
Show failing builds
Show logs of latest failure
Display pipeline metrics
Deploy stable version
```

---

## 💡 How It Works

Pipeline Jedi uses AI to analyze user commands and determine which UI component best matches the request. The selected component is dynamically rendered inside the conversational interface, demonstrating adaptive UI generation.

---

## 🌟 Why This Project Matters

Pipeline Jedi showcases the future of developer tooling by combining:

- Natural language interfaces  
- AI driven UI orchestration  
- Adaptive dashboard experiences  
- Context aware engineering workflows  

---

## 🧪 Future Improvements

- Real CI/CD tool integration  
- Streaming AI responses  
- Multi component UI generation  
- Deployment simulation workflows  
- Advanced log analysis  

---

## 🏆 Hackathon Submission

This project demonstrates Generative UI principles inspired by Tambo’s architecture by enabling AI driven component selection and dynamic interface rendering.

---

## 👨‍💻 Author

**Rahul Mahendrakar**

---

## 📜 License

MIT License

---

⭐ If you like this project, consider giving it a star!
