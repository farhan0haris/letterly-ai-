<div align="center">

<img width="100%" alt="Letterly AI — Job application workspace" src="https://capsule-render.vercel.app/api?type=waving&color=0:18181b,100:2563eb&height=190&section=header&text=LETTERLY%20AI&fontSize=52&fontColor=ffffff&fontAlignY=42&desc=Your%20job%20application%20workspace&descAlignY=65&descSize=17" />

**From resume to application — one connected workspace.**

Analyze the role. Understand your match. Write with confidence.

![React](https://img.shields.io/badge/React-18181b?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-18181b?style=for-the-badge&logo=vite)
![Groq](https://img.shields.io/badge/Groq-18181b?style=for-the-badge)
![Server-side AI](https://img.shields.io/badge/Server-side AI-2563eb?style=for-the-badge)

[Features](#features) · [Quick start](#quick-start) · [Privacy](#privacy--security) · [Architecture](#architecture)

</div>

---

## Overview

Letterly AI is a local-first job application workspace that turns resume information and job descriptions into structured insights and tailored application documents. It uses Groq for AI processing and keeps saved profiles and application history in the browser, without an application-owned backend database.

## Features

<div align="center">
<table>
<tr>
<td width="50%" align="center"><h3>01 / Resume intelligence</h3><p>Extract text from PDF, DOCX or TXT files and organize skills, education, experience, projects and certifications into an editable profile.</p></td>
<td width="50%" align="center"><h3>02 / Job analysis</h3><p>Extract requirements, keywords, responsibilities and preferred skills from a job description.</p></td>
</tr>
<tr>
<td align="center"><h3>03 / ATS-style matching</h3><p>Review an AI-estimated match score, matched skills, skill gaps and improvement suggestions.</p></td>
<td align="center"><h3>04 / Application package</h3><p>Generate cover letters, application emails and LinkedIn outreach messages tailored to a role.</p></td>
</tr>
<tr>
<td align="center"><h3>05 / Refine & export</h3><p>Edit, refine, copy and export generated documents using the available document tools.</p></td>
<td align="center"><h3>06 / Personal workspace</h3><p>Reuse saved resume profiles, revisit application history and switch between light and dark themes.</p></td>
</tr>
</table>
</div>

AI-generated matches are estimates, not official employer ATS scores. Review every generated document for accuracy before submitting it.

## Quick start

Install a Node.js version supported by the project's Vite version, then run:

```bash
git clone https://github.com/farhan0haris/letterly-ai-.git
cd letterly-ai-
npm install
npm run dev
```

Open `http://localhost:5173`.

### Configure hosted AI

Create your own authorized Groq API key in the [Groq Console](https://console.groq.com/keys). In Vercel, set the server-only environment variable `GROQ_API_KEY` and redeploy. Visitors do not enter keys. Never use a `VITE_` prefix for a secret.

For local AI development, use `vercel dev` with the server environment configured; plain Vite serves the interface only. Configure a Vercel Firewall rate limit for `/api/ai` before opening the app to unrestricted public traffic. The function includes best-effort per-instance throttling, not a distributed quota.

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Privacy & security

- Resume file text extraction takes place in the browser. AI-assisted parsing, matching, generation and refinement send relevant content through the Vercel API to Groq over HTTPS.
- Saved profiles, history, preferences are stored in browser local storage. Local storage is not an encrypted vault; avoid shared or untrusted browser profiles.
- Optional job URL extraction sends the supplied URL to the AllOrigins proxy. Paste the job description instead if the URL is private or sensitive.
- Letterly AI does not operate an application backend database. External providers have their own data handling practices, including [Groq's privacy policy](https://groq.com/privacy).
- Never place a private API key in a Vite `VITE_` environment variable or commit it to the repository. Clear site storage to remove locally saved keys and data.

## Architecture

```text
Resume file / Job description
            |
      Browser workspace
            |
   Text extraction & editable profile
            |
     Vercel API → Groq (server key)
            |
   Job analysis / ATS-style matching
            |
    Application package & refinement
            |
       Edit / Export / Save locally
```

```text
src/
  components/   Shared UI and API key prompt
  context/      Theme, history and toast state
  pages/        Workspace, dashboard, history and settings
  services/     Groq-powered AI operations and resume parsing
  utils/        Storage, prompts and document export
```

## Technology stack

<div align="center">
<img alt="React, Vite, JavaScript, HTML and CSS" src="https://skillicons.dev/icons?i=react,vite,js,html,css&theme=dark" />
</div>

| Layer | Technology |
| --- | --- |
| Interface | React, React Router, custom CSS |
| Build tooling | Vite |
| AI | Groq API, Llama model configured in the service |
| Resume extraction | PDF.js, Mammoth |
| PDF export | jsPDF |
| Storage | Browser localStorage |
| Icons | Lucide React |

## Developer

<div align="center">

Built by **Farhan Haris**

[GitHub](https://github.com/farhan0haris) · [LinkedIn](https://www.linkedin.com/in/farhan-haris-2651a5323/) · [Email](mailto:farhanharis100@gmail.com)

<img width="100%" alt="" src="https://capsule-render.vercel.app/api?type=waving&color=0:18181b,100:2563eb&height=90&section=footer" />

</div>

## License

Released under the [MIT License](LICENSE).
