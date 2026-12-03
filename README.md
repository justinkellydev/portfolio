# Justin Kelly — Portfolio

Minimal portfolio website with a GitHub Actions workflow that builds and deploys automatically on every push.

https://justinkellydev.github.io/portfolio/

## Tech Stack

- **React 18** with functional components and hooks
- **Vite** for fast dev server and bundling
- No CSS frameworks — all styling lives in `src/index.css` (CSS custom properties + small BEM-style classes)

## Project Structure

```
portfolio/
├── index.html                        # HTML entry point
├── vite.config.js                    # Vite config — set `base` to match your repo name
├── package.json
├── .gitignore
└── .github/
│   └── workflows/
│       └── deploy.yml                # GitHub Actions — auto-deploys on push to main
└── src/
    ├── main.jsx                      # React DOM entry point
    ├── App.jsx                       # Root component, nav state
    ├── index.css                     # Design tokens, layout, components, motion
    ├── data.js                       # All content: site links, experience, projects, stack
    ├── hooks/
    │   └── useInView.js              # IntersectionObserver hook for scroll animations
    ├── components/
    │   ├── Nav.jsx                   # Fixed navbar, scroll-spy highlight, mobile menu
    │   ├── SectionHeader.jsx         # Numbered eyebrow + section title
    │   └── FadeIn.jsx                # Scroll-triggered fade-up wrapper
    └── sections/
        ├── Hero.jsx                  # Landing screen with CTA buttons
        ├── Experience.jsx            # Work history timeline + education
        ├── Projects.jsx              # Project cards with tags
        ├── Stack.jsx                 # Skills grid
        └── Contact.jsx               # Email copy + social links
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view in browser.

## Customising

All content lives in `src/data.js`: name, email, social links, experience, projects, and stack.