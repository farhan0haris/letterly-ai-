<div align="center">

<img src="docs/artwork/letterly-hero.svg" width="100%" alt="Letterly AI — futuristic metallic document composition" />

<br/>

**A career workbench for the next chapter.**

Turn your experience into a considered application — from resume intelligence to tailored writing and opportunity tracking.

![React](https://img.shields.io/badge/React-173447?style=for-the-badge&logo=react&logoColor=58F2CB)
![Vite](https://img.shields.io/badge/Vite-173447?style=for-the-badge&logo=vite&logoColor=58F2CB)
![Groq](https://img.shields.io/badge/Groq-173447?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Vercel-173447?style=for-the-badge&logo=vercel)
![MIT](https://img.shields.io/badge/License-MIT-00776F?style=for-the-badge)

[Experience](#experience) · [Features](#features) · [Quick start](#quick-start) · [Architecture](#architecture) · [Security](#privacy--security)

</div>

---

## Experience

Letterly AI brings the entire job application process into a single local-first workspace. Import your resume, understand the target role, compare your experience with its requirements, generate a complete document package and track the opportunity.

<div align="center">
<img src="docs/artwork/letterly-themes.svg" width="100%" alt="Illustrated ION light and ECLIPSE dark themes with conceptual workspace previews" />
<p><sub>AI-authored vector concept artwork — illustrative, not live screenshots.</sub></p>
</div>

| ION / Light | ECLIPSE / Dark |
| :--- | :--- |
| Titanium Silver · Ocean Alloy · Ion Teal | Carbon Black · Violet Alloy · Solar Amber |
| Cool metallic surfaces and restrained contrast | Cinematic dark surfaces and warm amber highlights |

The FOLIO interface uses a 60–30–10 visual hierarchy, Barlow Condensed display typography, IBM Plex Sans and IBM Plex Mono, responsive layouts and lightweight CSS 3D document artifacts. No WebGL dependency is required.

## Features

<div align="center">
<table>
<tr>
<td width="50%" align="center"><h3>01 / RESUME INTELLIGENCE</h3><p>Import PDF, DOCX or TXT and review an editable profile of skills, experience, education and projects.</p></td>
<td width="50%" align="center"><h3>02 / ROLE ANALYSIS</h3><p>Extract job requirements, keywords and preferred skills from a target description.</p></td>
</tr>
<tr>
<td align="center"><h3>03 / ATS-STYLE MATCH</h3><p>Explore an AI-estimated match score, relevant skills, gaps and suggestions.</p></td>
<td align="center"><h3>04 / DOCUMENT STUDIO</h3><p>Generate six tailored application documents, then edit and refine the wording.</p></td>
</tr>
<tr>
<td align="center"><h3>05 / EXPORT & REFINE</h3><p>Copy content, choose available PDF templates, or export Word-compatible documents.</p></td>
<td align="center"><h3>06 / CAREER TRACKER</h3><p>Manage applications with board and list views, document history and locally saved profiles.</p></td>
</tr>
</table>
</div>

### Six documents. One opportunity.

| 01 — Cover letter | 02 — Short cover letter | 03 — Recruiter email |
| :--- | :--- | :--- |
| 04 — Application email | 05 — LinkedIn connection | 06 — LinkedIn follow-up |

> ATS-style scores are AI estimates, not an employer's actual ATS results. Review every generated document for accuracy before sending it.

## Quick start

Use Node.js 22.12+ (or a newer supported LTS version) and npm.

```bash
git clone https://github.com/farhan0haris/letterly-ai-.git
cd letterly-ai-
npm ci
npm run dev
```

Open the local URL printed by Vite. Plain Vite serves the interface; AI operations require the serverless endpoint.

### AI configuration

Create an authorized key in the [Groq Console](https://console.groq.com/keys), then set these environment variables in Vercel for the desired deployment environments:

| Variable | Required | Purpose |
| :--- | :---: | :--- |
| `GROQ_API_KEY` | Yes | Server-only AI credential |
| `GROQ_MODEL` | No | Preferred chat model, when available |

The backend discovers available Groq models and can fall back to another supported candidate if a model is retired. Visitors do not need to supply a key.

For local AI development, use the Vercel CLI with the server environment configured:

```bash
npx vercel dev
```

Never use a `VITE_` prefix for a secret. Never commit real credentials or paste them into public issues.

### Build and test

```bash
npm test
npm run build
npm run preview
```

The preview command serves the built frontend only; use Vercel for end-to-end AI operations.

## Architecture

```mermaid
flowchart TD
    A[Resume file and job description] --> B[React workspace]
    B --> C[Browser text extraction]
    C --> D[POST /api/ai]
    D --> E[Server-only Groq integration]
    E --> D
    D --> B
    B --> F[Review and refine documents]
    F --> G[PDF / Word-compatible export]
    F --> H[Browser local storage]
    H --> I[Tracker and history]
```

```text
api/              Vercel serverless AI endpoint
server/           Groq model discovery and AI operations
src/
  components/     Shared interface and CSS 3D artifacts
  context/        Theme, history and toast state
  pages/          Workspace, tracker, archive and settings
  services/       Browser API client and resume extraction
  utils/          Prompts, storage and document export
  editorial.css   FOLIO visual system, ION and ECLIPSE themes
docs/artwork/     AI-authored vector brand illustrations
tests/            Storage and fallback-key checks
```

## Privacy & security

- Resume text extraction happens in the browser; relevant content is sent via the Vercel API to Groq for AI processing.
- Saved profiles, application history and preferences stay in browser localStorage. This is not an encrypted vault.
- Optional job URL extraction sends the URL to AllOrigins; paste the description instead for private or sensitive URLs.
- The application has no application-owned backend database. External providers have their own data practices; see [Groq's privacy policy](https://groq.com/privacy).
- The API uses a server-only credential and best-effort per-instance throttling. Configure distributed or edge rate limiting for unrestricted public deployments.
- Review and rotate any credential previously exposed in source history or client-side deployments.

## Technology stack

<div align="center">
<img src="https://skillicons.dev/icons?i=react,vite,js,html,css,vercel&theme=dark" alt="React, Vite, JavaScript, HTML, CSS and Vercel" />
</div>

| Layer | Technology |
| :--- | :--- |
| Interface | React, React Router, Lucide, CSS 3D |
| Build | Vite |
| AI | Groq, server-side model selection |
| Hosting | Vercel serverless functions |
| Extraction | PDF.js, Mammoth |
| Export | jsPDF, Word-compatible HTML |
| Persistence | Browser localStorage |

---

<div align="center">

**Designed & developed by Farhan Haris**

[GitHub](https://github.com/farhan0haris) · [LinkedIn](https://www.linkedin.com/in/farhan-haris-2651a5323/) · [Email](mailto:farhanharis100@gmail.com)

Released under the [MIT License](LICENSE).

**LETTERLY / MAKE YOUR MOVE.**

</div>
