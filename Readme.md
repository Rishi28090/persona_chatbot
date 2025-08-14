Multi-Persona Gemini Chatbot (Node.js + Express + EJS)

An elegant, stateless chatbot that lets users pick between two distinct personas (two system prompts) from the UI. Uses Google’s Gemini API. Clean dark UI with persona logos, avatars, and polished chat bubbles.

Note on ethics: The personas are style-inspired only. The bot must not claim to be real people or imply endorsement.

✨ Features

🔀 Persona switcher (choose which system prompt to talk to)
🧠 Stateless requests (no sessions; simple server)
🖼️ Logos/avatars per persona in the UI
🖤 Modern dark chat UI (responsive)
🧩 Easy to add more personas


persona-chatbot/
├─ .env
├─ package.json
├─ server.js                  # Express server (Gemini backend)
├─ personas.js                # System prompts for each persona
├─ public/
│  ├─ css/
│  │  └─ style.css            # UI styles (dark theme)
│  ├─ images/
│  │  ├─ codecoach.png        # Persona 1 logo (replace with your image)
│  │  └─ softcoach.png        # Persona 2 logo (replace with your image)
│  ├─ index.html              # (If using pure HTML front-end) OR
│  └─ script.js               # Frontend logic (if using pure HTML)
└─ views/
   └─ index.ejs               # (If using EJS front-end; choose EJS or pure HTML)




1) Prerequisites
Node.js 18+
A API key (LLM APO)
Git installed

2) Clone & Install
git clone <repo-url>.git
cd persona-chatbot
npm install

3) Create .env

Create a file named .env in the project root:
AI_API_KEY=your_api_key_here
PORT=3000

4) Run the app
npm start
# or
node server.js
Open: http://localhost:3000

6) Pick a Persona & Chat
Click a persona .
Type your message and hit Send.
The backend will use the chosen persona’s system prompt for that request.