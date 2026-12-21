# Tracker

**Live site:** https://ndyashashwini.github.io/tracker/ — the browser URL is an info/landing page (pictures, uses, install steps, version history). The full Tracker app opens only from the installed icon.

**Repository:** https://github.com/ndyashashwini/tracker

**Current version:** 20261221-26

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

Tracker has separate Today, Study, Outing plan, and Summary pages. The Outing plan heading has a small **Budget app ↗** connector, grey/disabled until the separate Budget app URL is ready; Tracker has no expenses, amount fields, or outing-steps UI. Pages sit behind one top tab bar, with one common plain search symbol beside the profile. Search checks all four tabs and groups results by tab. Tasks support start/end times plus an optional time label, up to two symbols, page filters, round checkboxes, plain Edit, description, Study/Outing plan due dates, a small plain round “Keep for next day” checkbox (on by default), undo delete, and long-press whole-bubble drag reorder. Timed tasks on Today, Study, and Outing plan arrange themselves by start time (same-time tasks keep your order); tasks without time keep the manual place where you drag them between timed tasks. Adding or editing a time repositions the task automatically. Task overlap up to 15 minutes is allowed quietly; overlap over 15 minutes warns on that page and suggests a move time or **Keep both**, without changing times silently.

The installed app also has My Profile/Settings organised into Profile, Appearance, Reminder, Calendar, Data & Backup, App & Version, Uninstall, and Notes sections, with mandatory profile name, an emoji picker with last-four recent emojis or photo at a fixed size, light/dark switch, last-four recent colours plus a custom colour picker (disabled in dark mode), heading/body fonts, a whole-app text size slider (85%–125%, drag from small A to large A, reset to 100%), save-day reminder, automatic update checking (on open, on return, and back online — no periodic timer — plus a manual Check for update button in App & Version with clear updated/new-version status; after pushing code and the pipeline deploying, reopening or returning to installed Tracker shows a centered “✨ New version available” popup once for that version with Update now / Later (Later keeps the status and enabled Update button in App & Version; the popup waits while editing, dragging, typing, or another dialog is open and never shows on the landing page)), What's new, and uninstall guidance. Dark mode stays charcoal, grey, and soft white. Settings → Notes, below Uninstall, stores future update ideas with add, tick-when-done, and delete; notes save with Tracker data in the chosen folder and JSON backup.

Personal data can be saved to a user-chosen TrackerData folder in Chrome, with automatic `tracker-data.json` and dated backups. Profile → Data & Backup always shows the folder name (browsers do not reveal the full path) with Connected / Not chosen / Permission needed status and an **Update folder location** button; updating copies current data to the new folder and leaves the old folder untouched. If no folder is connected, **Save day** and **Backup data** show a “Can’t save data without database folder” popup with Choose folder / Cancel, while normal ticks still save temporarily in browser storage. On iPhone or another browser without a folder picker, Tracker explains the fallback and lets Save day / Backup continue with browser storage or a downloaded backup instead of trapping the user. Tracker shows the last saved place/time only after a successful write. Save day is available on Today, Study, and Outing plan; one tap stores all three pages plus the optional one-line daily note. Summary shows Today and Study dropdowns (Today open by default) with daily, weekly, and monthly donut charts, saved days, consistency, and streak. Outing plan summary data is saved in the background and included in data.xlsx, but is not shown as a Summary dropdown. The saved status appears only at the top of the app.

The save-day reminder is one simple switch: “Remind me to save the day 🔔 [switch]”. Turning it on asks for notification permission if needed; turning it off sends no reminder notification. Reminder time is editable. Tracker can show an in-app reminder while it is open and, only after notification permission is granted, a browser notification. A notification may not arrive if Tracker or the browser is closed.

Use **Backup data** before future Firebase sync. It downloads `tracker-data.json` and, if the TrackerData folder is connected, also saves a dated backup in `backups/`. Use **Restore data** to import that JSON again. **Download data.xlsx** and **Download data.json** are also in Profile → Data & Backup only; Summary has no backup/download controls. The data.xlsx file has three sheets — Today, Study, and Outing plan — with Date, Task, Time, Done, Description, and Daily note rows. There is no CSV export.

## Google Calendar setup (read-only)

Tracker can pull today’s scheduled calls and important days from Google Calendar into **Today’s schedule**. It uses read-only permission only, so Tracker cannot edit or delete calendar events. You choose which calendars to pull, for example Personal, Birthdays, and Holidays. If a calendar event overlaps a timed task, Tracker warns and suggests a new task time; you choose **Move task** or **Keep both**.

One-time Google setup:

1. Open [Google Cloud Console](https://console.cloud.google.com/) and create/select a project, for example `Tracker`.
2. Go to **APIs & Services → Library**, search **Google Calendar API**, and enable it.
3. Go to **APIs & Services → OAuth consent screen**. Choose **External** if asked, add the app name `Tracker`, your support email, and add yourself as a test user if Google asks.
4. Go to **APIs & Services → Credentials → Create credentials → OAuth client ID**.
5. Choose **Web application**.
6. Under **Authorized JavaScript origins**, add exactly:

   ```text
   https://ndyashashwini.github.io
   ```

7. Create the client and copy the **Client ID**. Do not copy or paste any client secret into Tracker.
8. Open installed Tracker → profile → **Google Calendar**, paste the Client ID, tap **Connect Google Calendar**, allow read-only access, and choose calendars to pull.

In Tracker Settings → Calendar, tap the 📝 notes symbol near **Connect Google Calendar** for these steps inside the app; tap **OK** to close the notes. Only the Google Cloud Console link is shown there, and the remaining steps are plain text.

Calendar auto-refresh can be **Manual**, **On app open**, or **Every hour** while Tracker is open. When disconnected, Refresh, auto-refresh, and calendar choices are disabled grey; Client ID, Connect, and 📝 stay enabled. If Google permission expires, Tracker asks you to reconnect.

The Client ID is a public app identifier, not a password. Tracker stores it in your Tracker settings/data so you do not need to paste it every time. Google may ask you to reconnect when permission expires.

The deployed site is an installable web app. The browser URL shows only the landing/info page — no tasks or personal data. Install it (Mac Chrome install button, or iPhone Safari → Share → Add to Home Screen), then open it from its **Tracker** icon; it opens in standalone mode without the browser address bar. The landing page, Settings → App & Version, and the in-app What's new share one version-history list in `routine.js` (`VERSION_HISTORY`); add a short entry there for every release. Version history is an open/close dropdown on both the website and in the app, with the latest version open by default. The Profile/Settings popup keeps one fixed responsive size across sections and scrolls long section content inside the popup. Task start/end and reminder times use a clock-face picker with AM/PM on the side and minute choices plus a custom minute; no scroll dropdown. Settings menu items stay compact at the top of the sidebar. Task time shows in brackets after the task name (for example, Class (7 to 9 AM) or Gym (after class)), with any description in smaller text below. In Add/Edit, Title and Time label share the first line, Start time and End time sit side by side on the second line, and Description stays below.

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

Open <http://localhost:8080>. Localhost is treated as the installed app for development/testing, so the full Tracker opens there; the public browser URL shows the landing page.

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

Open <http://localhost:8080>. Localhost is treated as the installed app for development/testing, so the full Tracker opens there; the public browser URL shows the landing page.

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

This is a standalone copy of the checklist for learning and deployment practice. Except for optional read-only Google Calendar connection, it does not connect to any account, and personal Tracker data stays in the chosen data folder or browser storage, not in the public repository.
