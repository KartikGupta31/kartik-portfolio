# Kartik Kasaudhan — Boarding Pass Portfolio

React + Vite + TypeScript, Tailwind CSS, Framer Motion, Lucide, html-to-image. Needs Node 22.

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # output in dist/

## Resume PDF
Your PDF is already at `public/Kartik_Kasaudhan_Resume.pdf`. To update it, replace that
file with the new PDF, keeping exactly the same name (capitals matter). Then update
`src/data/portfolio.ts` if facts changed; the page text is not read from the PDF.

Note: the PDF (and the site) make your email and phone number public.

## Add GitHub, repo and demo links
In `src/data/portfolio.ts`, set `profile.github`, and add `repo` / `demo` to any project.
A project with a `demo` URL shows ON TIME / LIVE.

## Deploy on Render (Static Site)
1. Create an empty GitHub repository, then from this folder:

       git init
       git add .
       git commit -m "Portfolio"
       git branch -M main
       git remote add origin <your-repository-URL>
       git push -u origin main

2. At dashboard.render.com choose **New > Static Site** and connect the repository.
3. Set **Build Command** to `npm install && npm run build`.
4. Set **Publish Directory** to `dist`.
5. Click **Create Static Site**. Later pushes to `main` redeploy automatically.

`render.yaml` holds the same settings if you prefer **New > Blueprint**.
