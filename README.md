# Mahesh Bhoi — Full Stack Developer Portfolio

A responsive, single-page personal portfolio for **Mahesh Bhoi**, a Full Stack Developer and Computer Engineering diploma graduate. The site showcases his background, services, technical skills, featured projects, experience and education timeline, resume download, and contact form.

**Live Site:** [https://mmahera-dev.github.io/Portfolio/](https://www.google.com/search?q=https%3A%2F%2Fmmahera-dev.github.io%2FPortfolio%2F)

## Features

- **Theme Switching:** Dark and light modes with `localStorage` persistence and dynamic `theme-color` meta updates.
- **Animations & Smooth Scrolling:** GSAP hero entrance animations, Lenis smooth scrolling, `IntersectionObserver` scroll-reveal transitions, animated stat counters, and a typing role effect.
- **Interactive UI:** Custom cursor ring and glow effect on fine-pointer devices, magnetic buttons, card spotlight tracking, a top scroll progress bar, and a back-to-top button.
- **Accessibility & Failsafes:** Keyboard-accessible navigation (`Escape` to close mobile menu), skip-to-content link, `prefers-reduced-motion` support, and a 4-second failsafe so content remains visible even if JavaScript fails to load.
- **Resume Download:** Direct PDF download (`assets/MaheshBhoi_Resume.pdf`) with a availability check and toast notification fallback.
- **Contact Form:** Client-side validation (required fields, email format, minimum message length, honeypot `_gotcha` field) integrated with Formspree.
- **SEO & Social Sharing:** Canonical URL, Open Graph metadata, Twitter card tags, and a custom `404.html` page for GitHub Pages.

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Core** | HTML5, CSS3, Vanilla JavaScript |
| **Animations & Scroll** | GSAP (`3.12.5`), Lenis (`1.1.13`) |
| **Typography & Icons** | Google Fonts (`Space Grotesk`), Font Awesome (`7.3.1`), inline SVG sprite |
| **Contact & Hosting** | Formspree, GitHub Pages |

> No package manager, bundler, or build step is required. External libraries are loaded via CDN.

## Project Structure

```text
Portfolio/
├── index.html                   # Main single-page portfolio
├── 404.html                     # Custom GitHub Pages 404 page
├── read-more.html               # Redirect helper to index.html#about
├── skills.html                  # Redirect helper to index.html#skills
├── README.md                    # Project documentation
├── css/
│   └── style.css                # Layout, theming, and animation styles
├── js/
│   └── main.js                  # Interactions, animations, and form validation
└── assets/
    ├── icon.png                 # Favicon and Apple touch icon
    ├── og-image.png             # Open Graph social preview image
    ├── Profile.png              # About section portrait
    └── MaheshBhoi_Resume.pdf    # Downloadable resume
```

## Portfolio Sections

1. **Home (`#home`)** — Hero introduction, animated role typing, and calls to action (*Explore My Work* and *Download Resume*).
2. **About (`#about`)** — Profile portrait, bio, education summary, and animated experience/project counters.
3. **Services (`#services`)** — Web Design, Frontend Development, Backend Development, and Full Stack Development.
4. **Skills & Technologies (`#skills`)** — Categorized stack covering Frontend, Backend, Databases, Tools, UI/UX Design, and Cloud Platforms.
5. **Featured Projects (`#projects`)** — Cards for *PixelCart*, *Nexus*, *Blog Platform*, *Student Management System*, *Library Management System*, and *Academic Project Management System*.
6. **Experience & Education (`#journey`)** — Timeline highlighting Diploma in Computer Engineering (K.J. Institute of Engineering & Technology), Full-Stack Development Intern (Thiranex.ai), and project-based full-stack learning.
7. **Contact (`#contact`)** — Social links (Email, GitHub, LinkedIn, Instagram, WhatsApp) alongside the Formspree contact form.

## Running Locally

Because this is a static site, you can open `index.html` directly in a browser or serve the folder locally:

```bash
npx serve .
```

Or use the **Live Server** extension in VS Code to preview `index.html`.

## Deploying to GitHub Pages

1. Push the repository to the `main` branch on GitHub.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, set the source to **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` directory, then save.

The site uses relative paths for assets in `index.html` and `/Portfolio/`-prefixed paths in `404.html` to match the GitHub Pages project subpath.

## Customization

- **Content & Links:** Update bio details, skills, project cards, social links, or the Formspree endpoint (`action` attribute on `#form`) in `index.html`.
- **Styles:** Adjust theme variables, colors, typography, and layout rules in `css/style.css`.
- **Behavior:** Modify typing words, animation timings, or validation messages in `js/main.js`.
- **Assets:** Replace files inside `assets/` while keeping the same filenames (`Profile.png`, `icon.png`, `og-image.png`, `MaheshBhoi_Resume.pdf`), or update their references in `index.html`.

## Contact

- **Email:** [mehramahesh135@gmail.com](mailto:mehramahesh135@gmail.com)
- **GitHub:** [https://github.com/mmaheradev](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Fmmaheradev)
- **LinkedIn:** [https://www.linkedin.com/in/mahesh-bhoi/](https://www.google.com/search?q=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fmahesh-bhoi%2F)
