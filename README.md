# Portfolio (new)

Personal portfolio of Pranay V: Electronics & Communication engineer working across embedded systems, PCB design, AI/ML and full-stack software.

## Features
- Multi-page static site: home, experience and certifications
- Animations with GSAP + ScrollTrigger, typed text (Typed.js), tilt cards (vanilla-tilt)
- Sections rendered from data in `main.js`: education, skills, patents and more
- Alternative Express version (`server.js`): animated 3D PCB/circuit scene (Three.js) with a React UI, a `/api/data` endpoint and a contact form saved to `messages.json`

## Tech stack
HTML, CSS, JavaScript, GSAP, Typed.js, vanilla-tilt; Node.js, Express, React 18 (UMD), Three.js for the server version.

## Project structure
| File | Purpose |
|---|---|
| `index.html`, `experience.html`, `certifications.html` | Static pages |
| `main.js`, `styles.css` | Page logic, data and styles |
| `server.js` | Express version with the 3D scene and contact API |
| `messages.json` | Contact form messages (server version) |

## How to run
**Static site:** open `index.html` in a browser.

**Express version**
```bash
npm install express
node server.js
```
Open http://localhost:3000.
