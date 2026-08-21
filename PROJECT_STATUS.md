# Project Status: Lerato & Nhlanhla's Wedding Website

## 1. Overview & Tech Stack
This project is a modern, responsive wedding website for **Lerato & Nhlanhla**.

* **Framework & Build Tool**: React 19 + Vite 8
* **Styling & Animations**: Modern CSS (Flexbox/Grid), Framer Motion 12, Lucide React icons
* **Routing**: React Router 7 (`/` for Home, `/details` for Details)
* **Utilities**: Custom RSVP email templates, FTP deployment script, WhatsApp & Google Calendar integration helpers

---

## 2. Codebase Architecture

```
Wedding/
├── public/                 # Static public assets (favicons, images)
├── email-templates/        # Guest communication HTML email templates (01 to 06)
├── scripts/                # Build and deployment utilities (FTP script)
├── Resources/              # Content briefs, mockups, and high-res photo assets
├── src/
│   ├── assets/             # Component assets (hero image, brand SVGs)
│   ├── components/         # Reusable UI components
│   │   ├── CountdownTimer  # Event countdown component
│   │   ├── CoupleIntro     # Bride & Groom profile highlights
│   │   ├── DressCodeCard   # Attire guide & color palette visualization
│   │   ├── FloatingRings   # Animated background ring particle effects
│   │   ├── GiftSection     # Registry & gift preferences
│   │   ├── Hero            # Main hero landing section
│   │   ├── LoveBuiltToLast # Structural love story highlight
│   │   ├── LoveStory       # Timeline of the couple's relationship
│   │   ├── Navigation      # Responsive navbar
│   │   ├── RSVPForm        # Interactive guest RSVP form
│   │   ├── ShortGallery    # Photo gallery grid
│   │   └── VIPGuests       # Special guest section
│   ├── pages/              # Primary route pages (Home.jsx, Details.jsx)
│   ├── utils/              # Integrations (calendar.js, mailchimp.js, whatsapp.js)
│   └── templates/          # HTML email template source files
└── vite.config.js          # Vite build configuration
```

---

## 3. Current Status

* **Application Setup**: Fully functional React + Vite frontend with multi-page navigation and interactive UI elements.
* **Git Repository**: Initialized locally with customized `.gitignore` protecting dependencies, secret files, build artifacts (`dist/`), and archives (`wedding_deployment.zip`).
* **Autonomous Sync Workflow**: Configured via `.antigravity/rules.md` for seamless cross-device synchronization and automated session briefings.

---

## 4. Next Steps

- [ ] Connect remote GitHub repository (`git remote add origin <URL>`).
- [ ] Push main branch to remote GitHub repository.
- [ ] Review and test mobile responsiveness across all pages.
- [ ] Finalize backend integration for RSVP submission handling (Mailchimp/Formspree/API).
- [ ] Deploy updated build to production environment.
