<p align="center">
  <h1 align="center">⚡ Outreach.AI</h1>
  <p align="center">
    <strong>AI-Powered Cold Outreach Message Generator</strong>
  </p>
  <p align="center">
    Craft personalized, human-toned outreach messages under 80 words — instantly.
    <br />
    Built for freelancers, developers & founders who hate sounding like a sales bot.
  </p>
  <p align="center">
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#deployment">Deploy</a>
  </p>
</p>

---

## 🎯 What is this?

**Outreach.AI** is a sleek, dark-themed web app that generates hyper-personalized cold outreach messages using Google's Gemini AI. Just fill in who you are, who you're reaching out to, and what they need — the AI crafts a message that sounds like a real person, not a template.

No backend. No sign-up. No BS. Runs 100% in your browser.

---

## ✨ Features

- 🤖 **AI-Powered Generation** — Uses Google Gemini API (`gemini-2.5-flash-lite`) for smart, context-aware messages
- 🎨 **Premium Dark UI** — Glassmorphic design with smooth animations, gradient accents & micro-interactions
- 📋 **One-Click Copy** — Copy subject line, message body, or everything with a single click
- 🏷️ **Interactive Skill Tags** — Add your skills with preset suggestions or custom inputs
- 📱 **Multi-Platform Support** — Tailored messages for LinkedIn, Email, Twitter/X & Reddit
- ✉️ **Smart Subject Lines** — Auto-generates email subject lines only when platform is Email
- 📊 **Word Counter** — Real-time word count with warnings if over 80 words
- 🕐 **Outreach History** — Last 5 generated messages cached locally for quick access
- 🔒 **Privacy First** — API key stored in your browser's localStorage, never sent to any server
- 🚀 **Vercel Ready** — Zero-config deployment, no backend required

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 19 + Vite |
| **Styling** | Tailwind CSS v4 |
| **Icons** | Lucide React |
| **AI Model** | Google Gemini API |
| **Deployment** | Vercel |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- A free [Google AI Studio](https://aistudio.google.com/) API Key

### Installation

```bash
# Clone the repo
git clone https://github.com/praxxz/cold-outreach-ai.git

# Navigate to the project
cd cold-outreach-ai

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Setup API Key

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Create a free API key
3. Click the ⚙️ **Settings** icon in the app header
4. Paste your key and hit **Save**

That's it. Start generating outreach messages instantly.

---

## 📁 Project Structure

```
cold-outreach-ai/
├── index.html                    # Entry point with SEO meta tags
├── vite.config.js                # Vite + Tailwind v4 plugin config
├── package.json
├── src/
│   ├── main.jsx                  # React mount
│   ├── App.jsx                   # Main dashboard & state management
│   ├── index.css                 # Tailwind theme, glassmorphism, animations
│   ├── App.css
│   ├── utils/
│   │   └── gemini.js             # Gemini API client (direct fetch)
│   └── components/
│       ├── ApiKeyModal.jsx       # API key manager with localStorage
│       ├── OutreachForm.jsx      # All 8 input fields + platform cards
│       └── OutputPreview.jsx     # Result display, editor, copy & word count
```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Import Project**
3. Select your repo → Deploy

No environment variables needed. Each user enters their own API key in the browser.

### Build for Production

```bash
npm run build
```

Output is generated in the `dist/` folder, ready to serve from any static host.

---

## 🔒 Privacy & Security

- **No backend server** — Everything runs in your browser
- **API key stays local** — Stored in `localStorage`, never transmitted to any third-party
- **No tracking** — Zero analytics, zero cookies, zero data collection
- **Direct API calls** — Your browser talks directly to Google's API

---

## 📝 How It Works

1. **Fill the form** — Enter your name, skills, client details, project info & pain point
2. **Choose platform** — Select LinkedIn, Email, Twitter/X, or Reddit
3. **Generate** — AI crafts a personalized message under 80 words
4. **Edit & Copy** — Tweak the output if needed, then copy with one click
5. **Send** — Paste it on the platform and land that client 🎯

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to open a PR.

---

## 👨‍💻 Built By

**[Pratham]** — Developer, builder, and freelancer who got tired of writing the same outreach messages over and over.

---

<p align="center">
  <strong>If this helped you land a client, give it a ⭐</strong>
</p>
