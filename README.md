# Ranjit Rai — Portfolio

React + TypeScript (Vite) frontend, Express + TypeScript API, Nodemailer contact form, deployed on Vercel.

## Folder structure

```
api/index.ts          Express app (contact form + Nodemailer). Vercel runs it as a serverless function.
server/dev.ts         Runs the same Express app locally on port 5000
src/assets/
  images/             profile.jpg
  documents/          RanjitRai_CV.pdf
  icons/              favicon.svg
  styles/             styles.css (theme colors and layout)
src/data/portfolio.ts ALL website content (edit text, skills, projects here); imports the photo and CV
src/components/       Navbar, Hero, Features, About, Skills, Portfolio, Experience, Contact
src/vite-env.d.ts     Lets TypeScript import .css/.jpg/.pdf/.svg files
vercel.json           Sends /api/* to the Express function
```

## 1. Run locally

Node.js 18 or newer is required.

```bash
npm install
copy .env.example .env    # Windows (macOS/Linux: cp .env.example .env)
npm run dev               # website: http://localhost:5173  |  API: http://localhost:5000
```

## 2. Gmail App Password (for Nodemailer)

1. Open https://myaccount.google.com → **Security**
2. Turn on **2-Step Verification**
3. Search **App passwords** → create one (name: "Portfolio")
4. Open `.env` and paste the 16-character password after `EMAIL_PASS=` (no spaces)
5. Stop and restart `npm run dev` so the new values are loaded

Never commit `.env` and never share this password. `.gitignore` already excludes it.

## 3. Push to GitHub

```bash
git init
git add .
git commit -m "Portfolio website"
git branch -M main
git remote add origin https://github.com/RanjiRai/portfolio.git
git push -u origin main
```

(Create an empty repo named `portfolio` on GitHub first.)

## 4. Deploy on Vercel

1. Go to https://vercel.com → sign in with GitHub
2. **Add New → Project** → import the `portfolio` repo
3. Framework is detected as **Vite**; leave the build settings as they are
4. Open **Environment Variables** and add:
   - `EMAIL_USER` = ranjitrai3456@gmail.com
   - `EMAIL_PASS` = your 16-character App Password
   - `EMAIL_TO` = ranjitrai3456@gmail.com
5. Click **Deploy** → the site goes live at `your-project.vercel.app`
6. After deploying, send yourself a test message from the contact form.

If you change environment variables later, go to **Deployments → Redeploy** so they take effect.

To get the address `ranjitrai.vercel.app`, open **Settings → Domains** and add it, if that name is free.

## Editing content

- Text, skills, experience, projects: `src/data/portfolio.ts`
- Skill logos come from Devicon (https://devicon.dev), an open-source icon set loaded from the jsDelivr CDN. To add a skill, add `{ name: "Docker", icon: "docker" }` to a group in `techStack`; the `icon` value is the name shown on devicon.dev. Use `mono: true` for black logos so they turn white in dark mode.
- Project links: replace each `github: "https://github.com/RanjiRai"` with that project's repo URL, and add `live: "https://..."` if it has a demo
- LinkedIn: add `{ label: "LinkedIn", href: "https://www.linkedin.com/in/your-id", icon: "linkedin" }` to `socials`
- Photo / CV: replace `src/assets/images/profile.jpg` or `src/assets/documents/RanjitRai_CV.pdf` (keep the same file names)
- Colors: the `--accent` variable (dark and light) at the top of `src/assets/styles/styles.css`

## Contact API

`POST /api/contact` with JSON `{ name, email, subject, message }`

- Validates on both client and server
- Honeypot field + rate limit (5 messages per 15 minutes per IP) against spam
- Sends the message to `EMAIL_TO` with reply-to set to the visitor, then sends the visitor an auto-reply
