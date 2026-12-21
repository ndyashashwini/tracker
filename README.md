# Tracker

**Live app:** https://ndyashashwini.github.io/tracker/

**Repository:** https://github.com/ndyashashwini/tracker

A small daily-routine checklist app, made as a friendly project for practising DevOps.

Routine included:

- Morning class, 7:00-9:00 AM
- Cook before husband leaves for office, before 11:00 AM
- Clean home after 11:00 AM
- Preparation and practice
- Afternoon coffee break
- Workout at 5:00 PM
- Evening discussion class, 6:30-7:00 PM
- Dinner at 7:15 PM
- Practice, prepare tomorrow's breakfast, pending tasks, sleep early

Tracker has separate Today, Study, Life, and History pages behind one top tab bar, with one common plain search symbol beside the profile. Search checks all four tabs and groups results by tab. Tasks support up to two symbols, page filters, round checkboxes, plain Edit, description, Study/Life due dates, a small plain round “Keep for next day” checkbox (on by default), undo delete, and long-press whole-bubble drag reorder.

The installed app also has My Profile/Settings with profile name, emoji or photo at a fixed size, light/dark switch, last-four recent colours plus a custom colour picker (disabled in dark mode), heading/body fonts, text size, save-day reminder, update, What's new, and uninstall guidance. Dark mode stays charcoal, grey, and soft white.

Personal data can be saved to a user-chosen TrackerData folder in Chrome, with automatic `tracker-data.json` and dated backups. Browser storage and JSON export/import are fallbacks, and Tracker shows the last saved place/time only after a successful write. Save day stores a daily snapshot and optional one-line daily note for History, weekly improvement, 7/30-day averages, consistency, and streak. CSV export includes due date and daily note.

The save-day reminder is optional. Tracker can show an in-app reminder while it is open and, only after notification permission is granted, a browser notification. A notification may not arrive if Tracker or the browser is closed.

The deployed site is also an installable web app. Install it or add it to the home screen/dock, then open it from its **Tracker** icon; it opens in standalone mode without the browser address bar.

## Project structure

```text
.
├── server.js                 # Tiny Node.js server, no dependencies
├── page-template.js          # Shared HTML template
├── app.js                    # Browser checklist logic
├── routine.js                # Routine data + progress calculation
├── styles.css                # Styling
├── manifest.webmanifest      # Installable app name, icon, standalone mode
├── service-worker.js         # Offline cache and update handling
├── icons/                    # App icons
├── test/routine.test.js      # Node tests
├── Dockerfile
├── docker-compose.yml
├── scripts/build-static.js   # Builds dist/ for GitHub Pages
├── .github/workflows/ci.yml  # GitHub Actions CI: tests + Docker build
├── .github/workflows/pages.yml # GitHub Actions CD: deploy to GitHub Pages
└── k8s/                      # Optional Kubernetes practice manifests
```

## 1. Run locally

You need Node.js 20 or newer. There are no packages to install.

```bash
npm test
npm start
```

Open <http://localhost:8080>.

Health check:

```bash
curl http://localhost:8080/health
```

## 2. Push it to GitHub

Create an empty repository on GitHub first, for example `tracker`. Do not add a README there, because this project already has one.

Then, inside this folder:

```bash
git init
git add .
git commit -m "Add Tracker app"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/tracker.git
git push -u origin main
```

Replace `YOUR_GITHUB_USERNAME` with your GitHub username.

After the push, open the **Actions** tab in GitHub. The CI workflow runs the tests and builds the Docker image on every push and pull request to `main`.

## 3. Run with Docker

```bash
docker build -t tracker .
docker run --rm -p 8080:8080 tracker
```

Open <http://localhost:8080>.

Or with Docker Compose:

```bash
docker compose up --build
```

Stop it with `Ctrl+C`, then:

```bash
docker compose down
```

## 4. DevOps practice ideas, in order

1. **Git basics:** make a small change, commit it, push it, and watch GitHub Actions run.
2. **CI:** break a test on a branch, open a pull request, see CI fail, fix it, and see it pass.
3. **Docker:** change the port mapping, inspect the image with `docker images`, and check logs with `docker logs`.
4. **Container registry:** publish the image to GitHub Container Registry (GHCR).
5. **Kubernetes:** replace `YOUR_GITHUB_USERNAME` in `k8s/deployment.yaml`, then run:

   ```bash
   kubectl apply -f k8s/
   kubectl get pods
   kubectl get service everyday-life-checklist
   ```

6. **CD:** extend the GitHub Actions workflow to build and push the image to GHCR after tests pass on `main`.

## Deploy to GitHub Pages

This repository is set up so the app works from GitHub, not only locally.

1. Push the code to a **public** GitHub repository named `tracker`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. If the first “Deploy to GitHub Pages” run failed before Pages was enabled, open that workflow and choose **Run workflow**, or push another commit.
5. When the deploy job is green, open:

   ```text
   https://YOUR_GITHUB_USERNAME.github.io/tracker/
   ```

How it works: on every push to `main`, GitHub Actions checks out the repo, sets up Node, runs `npm test`, runs `npm run build` to create the static site in `dist/`, uploads that as a Pages artifact, and deploys it. The `dist/` folder and `node_modules/` are not committed; the pipeline recreates them.

After the site is verified live, the local folder can be deleted. GitHub is then the source of truth, and future edits can be made in GitHub Codespaces or by cloning the repo again when needed.

## Notes

This is a standalone copy of the checklist for learning and deployment practice. It does not connect to any account, and personal Tracker data stays in the chosen data folder or browser storage, not in the public repository.
