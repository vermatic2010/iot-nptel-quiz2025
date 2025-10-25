# IoT_NPTEL_QUIZ — Deploy to Vercel

This is a small static site (index.html, script.js, style.css). You can deploy it to Vercel as a static project.

Prerequisites
- Node.js and npm installed (for the `vercel` CLI). If you prefer, you can use `npx` without installing globally.
- A Vercel account (sign up at https://vercel.com).

Quick deploy (recommended)
1. Open PowerShell in the project folder `c:\Users\verma\Downloads\IoT_NPTEL_QUIZ`.

2. (Optional) Install Vercel CLI globally:

```powershell
npm i -g vercel
```

3. Login and deploy (using npx is easiest — it runs without global install):

```powershell
npx vercel login
npx vercel                # runs the interactive deploy (use --prod for production)
# or deploy directly to production:
# npx vercel --prod
```

4. Follow the prompts. Vercel will detect a static project and deploy the files from this directory.

Notes
- There's a `vercel.json` file included to make this a static deployment.
- For continuous deployments, push this repository to GitHub and connect the repo inside the Vercel dashboard.

Troubleshooting
- If your app uses `fetch` or modules that require HTTP (CORS or module imports), deploy or run a local server instead of opening the file with the browser file:// protocol.
- If you prefer a Git-based deployment, push to a Git provider and connect the repo in Vercel.

If you want, I can run the deploy command from a terminal now (I'll need you to confirm you want me to run `npx vercel`, and you'll need to authenticate when prompted).