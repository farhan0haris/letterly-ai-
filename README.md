# ⚡ Letterly AI — AI Cover Letter Generator

Write better cover letters, faster. Generate personalized, role-tailored cover letters in seconds using Groq AI.

![Design](https://img.shields.io/badge/Design-Apple%20%2B%20Claude%20Inspired-000000?style=for-the-badge&logoColor=white)
![Security](https://img.shields.io/badge/Security-100%25%20Client--Side-10B981?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-0071E3?style=for-the-badge)

---

## ✨ Features

- **AI-Powered Generation**: Leverages Groq AI (Llama 3.3 70B) to analyze your resume and draft a tailored cover letter for any job description.
- **Multiple Writing Tones**: Choose between Professional, Formal, Friendly, Confident, Concise, or Persuasive tones.
- **Local Resume Parsing**: Upload PDF, DOCX, or TXT resumes directly to extract your profile and skills safely in your browser.
- **Formatted PDF Export**: Download your final cover letter as a clean, professionally formatted PDF or Word document.
- **Copy & Edit**: Edit content directly in the browser or copy to your clipboard with one click.
- **Local Application History**: Saved applications stay cached offline in your browser's local storage for easy retrieval.
- **Light & Dark Mode**: Refined theme system inspired by modern editorial software aesthetics.

---

## 🔒 Privacy & Security Model

Letterly AI is engineered with strict **client-side privacy** principles:

- **100% Client-Side**: All file parsing, form data, and generated letters stay stored exclusively inside your browser's `localStorage`.
- **Zero Backend Databases**: No server-side databases, accounts, or analytics tracking your personal information.
- **Direct API Connection**: When using your own Groq API key, requests are sent directly to Groq's endpoints without third-party logging.

---

## 🔑 Groq API Keys

Letterly AI includes a shared fallback API key out of the box so you can start generating immediately.

To use your own API key for unlimited speed and rate limits:
1. Open **Settings** or click the **API Key** button.
2. Paste your personal Groq API key (available at [console.groq.com](https://console.groq.com/keys)).
3. Your key is stored securely in your local browser storage.

---

## 🚀 Quick Start

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/farhan0haris/letterly-ai-.git
   cd letterly-ai-
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Local Dev Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

---

## 🛠️ Tech Stack

- **Framework**: React 19, Vite 8, React Router v7
- **Styling**: Vanilla CSS (Custom Design System, Zero CSS Frameworks)
- **AI Engine**: Groq API — Llama 3.3 70B Versatile
- **Document Parsing**: `pdfjs-dist`, `mammoth`
- **PDF Export**: `jspdf`
- **Icons**: `lucide-react`

---

## 👤 Developer & Contact

Created by **Farhan Haris**.

- **Email**: [farhanharis100@gmail.com](mailto:farhanharis100@gmail.com)
- **GitHub**: [github.com/farhan0haris](https://github.com/farhan0haris)
- **Instagram**: [@_farhan.haris](https://instagram.com/_farhan.haris)

---

## 📄 License

Distributed under the MIT License. Feel free to use and adapt!
