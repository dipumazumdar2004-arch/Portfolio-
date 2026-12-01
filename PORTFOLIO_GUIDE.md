# Portfolio Maintenance & Deployment Guide — Dipu Mazumdar

## 1. Technology Stack
- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide React icons
- **Backend**: Node.js + Express (`server.ts`) serving both the frontend and `/api/contact`
- **Data Architecture**: Centralized in `src/data/portfolioData.ts` for fast, zero-risk content updates

---

## 2. How to Edit Personal Information
Open `src/data/portfolioData.ts` and edit:
- `PERSONAL_PROFILE`: Update your `heroIntroduction`, `aboutNarrative`, `interests`, `photoUrl`, or `tagline`.
- `EDUCATION_DATA`: Update `sessionPlaceholder` (e.g., `2024 – 2026`) and `editableHighlights`.
- `ACHIEVEMENTS_PLACEHOLDERS`: Replace the placeholder titles, issuers, and years as you earn certificates, workshops, or awards.
- `CONTACT_INFO`: Replace the email, phone, LinkedIn, GitHub, and Axioscript placeholders with your live details.

---

## 3. How to Add New Projects
Open `src/data/portfolioData.ts` and locate `FEATURED_PROJECTS`.
Copy one of the existing project objects and paste it at the end of the array:
- Update `id` (unique string), `index` (e.g., `'04'`), `title`, `category`, `shortDescription`, and `fullDescription`.
- Set `technologies` to the exact stack used in that project.
- List only verified, implemented features inside `confirmedFeatures`.

---

## 4. How to Update Axioscript Services
In `src/data/portfolioData.ts`, locate `AXIOSCRIPT_DATA`:
- Edit `description`, `websitePlaceholder`, and `socialPlaceholder`.
- Add, remove, or edit objects inside `services` (`index`, `title`, `description`, `points`).

---

## 5. How to Add Your Photo & Real Project Screenshots
1. Place your image files inside `src/assets/images/` (e.g., `src/assets/images/dipu-portrait.jpg` or `pharmacy-screen.png`).
2. Update `PERSONAL_PROFILE.photoUrl` or each project's `image` field in `src/data/portfolioData.ts` to `/src/assets/images/your-file.jpg`.
3. Update `photoCaption` / `imageCaption` to remove the placeholder label.

---

## 6. How to Configure the Contact Form Email Delivery
The contact form submits to `POST /api/contact` in `server.ts`, validates input, applies rate limiting, and saves inquiries to `data/inquiries.json`.

To also forward every contact submission directly to your email inbox via **Resend**:
1. Create a free account at [resend.com](https://resend.com) and generate an API key.
2. Add these variables to your `.env` or hosting environment secrets:
   - `RESEND_API_KEY="re_your_api_key"`
   - `CONTACT_RECIPIENT_EMAIL="your-email@example.com"`
   - `CONTACT_FROM_EMAIL="Portfolio Contact <onboarding@resend.dev>"` (or your verified domain sender)
3. Restart the server. All messages will automatically forward to your inbox and still back up in `data/inquiries.json`.

---

## 7. How to Publish the Website Online

### Option A: GitHub Pages (Static Hosting)
1. Push all project files (including `.github/workflows/static.yml`, `vite.config.ts`, and `package.json`) to your `main` branch on GitHub.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions** (instead of "Deploy from a branch").
4. Wait ~1 minute for the **Deploy static content to Pages** workflow in the **Actions** tab to finish—it automatically runs `npm install`, `npm run build`, and publishes `./dist` to `https://dipumazumdar2004-arch.github.io/Portfolio-/`.
5. *(Optional)* To receive contact form submissions without opening an email client on GitHub Pages, create a free Formspree form and paste its URL into `CONTACT_INFO.formspreeEndpoint` in `src/data/portfolioData.ts`.

### Option B: Full-Stack Node.js Hosting (Cloud Run, Render, Railway)
1. Build the production frontend bundle:
   ```bash
   npm run build
   ```
2. Start the production server (serves `dist/` and `/api/contact` on port 3000):
   ```bash
   NODE_ENV=production npm start
   ```

---

## 8. Final Testing Checklist
- [ ] Verify desktop (1440px), tablet (768px), and mobile (375px) layouts have zero horizontal overflow.
- [ ] Confirm all top navigation links scroll smoothly to the right sections and the mobile menu opens/closes cleanly.
- [ ] Test project category filter tabs (`All`, `Business ERP`, `Healthcare`, `Web & QR`).
- [ ] Click **View Details** on all three projects and verify `Esc` and close buttons work.
- [ ] Click **Inquire About This Project** inside a project modal and verify it scrolls to `#contact` with the Subject pre-filled.
- [ ] Submit the Contact form with valid inputs and confirm a 200 success response.
- [ ] Verify invalid email or short message inputs trigger helpful validation messages.
